import os
import re
import base64
from datetime import datetime
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session

from backend.database import get_db
from backend.models import Complaint, User
from backend.schemas import ComplaintResponse
from backend.rules import evaluate_complaint_rules
from backend.auth import require_admin_or_officer
from backend.ai_service import (
    analyze_complaint_image,
    calculate_gps_distance_meters,
    calculate_cosine_similarity
)

router = APIRouter(
    prefix="/complaints",
    tags=["Complaints"]
)

UPLOAD_DIR = "/tmp/uploads" if os.environ.get("VERCEL") else "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
MIME_TYPES = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp"
}
MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024  # 5 MB


def save_uploaded_file(file: UploadFile) -> tuple[str, str]:
    original_name = os.path.basename(file.filename or "")
    ext = os.path.splitext(original_name)[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Invalid file type. Only JPG, JPEG, PNG, and WEBP images are allowed."
        )

    contents = file.file.read()
    if len(contents) > MAX_FILE_SIZE_BYTES:
        raise HTTPException(
            status_code=400,
            detail="File too large. Maximum allowed size is 5MB."
        )

    # Save temp copy locally for AI processing if needed
    clean_base = re.sub(r"[^a-zA-Z0-9_-]", "_", os.path.splitext(original_name)[0])[:40]
    timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
    safe_filename = f"{timestamp}_{clean_base}{ext}"
    file_path = os.path.join(UPLOAD_DIR, safe_filename)

    with open(file_path, "wb") as buffer:
        buffer.write(contents)

    # Convert to Base64 data URL so images persist in TiDB Cloud on Vercel
    mime_type = MIME_TYPES.get(ext, "image/jpeg")
    encoded = base64.b64encode(contents).decode("utf-8")
    data_url = f"data:{mime_type};base64,{encoded}"

    return data_url, file_path


@router.post("/", response_model=ComplaintResponse)
def create_complaint(
    citizen_id: int = Form(...),
    title: str = Form(...),
    description: Optional[str] = Form(None),
    latitude: float = Form(...),
    longitude: float = Form(...),
    location_text: Optional[str] = Form(None),
    image: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    citizen = db.query(User).filter(User.user_id == citizen_id).first()
    if not citizen:
        raise HTTPException(status_code=404, detail="Citizen user not found")

    image_url, local_file_path = save_uploaded_file(image)

    ai_result = analyze_complaint_image(local_file_path, title=title, description=description or "")
    detected_category = ai_result["category"]
    confidence_score = ai_result["confidence"]
    embedding_json = ai_result["embedding_json"]

    is_duplicate = False
    duplicate_of_id = None

    active_complaints = db.query(Complaint).filter(
        Complaint.ai_category == detected_category,
        Complaint.status != "Resolved",
        Complaint.is_duplicate == False
    ).all()

    for existing in active_complaints:
        distance_m = calculate_gps_distance_meters(
            latitude, longitude, existing.latitude, existing.longitude
        )
        similarity = calculate_cosine_similarity(embedding_json, existing.image_embedding)

        if distance_m <= 50.0 and (similarity >= 0.80 or distance_m <= 15.0):
            is_duplicate = True
            duplicate_of_id = existing.complaint_id
            break

    rule_result = evaluate_complaint_rules(
        category=detected_category,
        description=description,
        is_duplicate=is_duplicate
    )

    new_complaint = Complaint(
        citizen_id=citizen_id,
        title=title,
        description=description,
        image_url=image_url,
        latitude=latitude,
        longitude=longitude,
        location_text=location_text,
        ai_category=detected_category,
        ai_confidence=confidence_score,
        image_embedding=embedding_json,
        priority=rule_result["priority"],
        recommended_department=rule_result["recommended_department"],
        is_duplicate=is_duplicate,
        duplicate_of_id=duplicate_of_id,
        status="Pending"
    )

    db.add(new_complaint)
    db.commit()
    db.refresh(new_complaint)
    return new_complaint


@router.get("/", response_model=List[ComplaintResponse])
def get_all_complaints(
    status: Optional[str] = None,
    category: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Complaint)
    if status:
        query = query.filter(Complaint.status == status)
    if category:
        query = query.filter(Complaint.ai_category == category)
    return query.order_by(Complaint.created_at.desc()).all()


@router.put("/{complaint_id}/assign", response_model=ComplaintResponse)
def assign_officer(
    complaint_id: int,
    officer_id: int = Form(...),
    priority: Optional[str] = Form(None),
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_admin_or_officer)
):
    complaint = db.query(Complaint).filter(Complaint.complaint_id == complaint_id).first()
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")

    officer = db.query(User).filter(User.user_id == officer_id, User.role == "officer").first()
    if not officer:
        raise HTTPException(status_code=404, detail="Valid officer user not found")

    complaint.assigned_officer_id = officer_id
    complaint.status = "Assigned"
    if priority:
        complaint.priority = priority

    db.commit()
    db.refresh(complaint)
    return complaint


@router.put("/{complaint_id}/resolve", response_model=ComplaintResponse)
def resolve_complaint(
    complaint_id: int,
    resolution_notes: str = Form(...),
    proof_image: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_admin_or_officer)
):
    complaint = db.query(Complaint).filter(Complaint.complaint_id == complaint_id).first()
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")

    proof_url, _ = save_uploaded_file(proof_image)
    complaint.resolution_image_url = proof_url
    complaint.resolution_notes = resolution_notes
    complaint.status = "Resolved"

    db.commit()
    db.refresh(complaint)
    return complaint