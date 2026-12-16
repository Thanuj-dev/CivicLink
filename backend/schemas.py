from datetime import datetime
from typing import Optional
from pydantic import BaseModel, EmailStr, Field


class UserCreate(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(..., min_length=8)
    phone: Optional[str] = None
    role: str = Field(default="citizen")  # 'citizen', 'admin', 'officer'
    department: Optional[str] = None      # e.g., 'Road', 'Waste', 'Drainage', 'Lighting'


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    user_id: int
    full_name: str
    email: str
    phone: Optional[str]
    role: str
    department: Optional[str]

    model_config = {
        "from_attributes": True
    }


class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse


class ComplaintResponse(BaseModel):
    complaint_id: int
    citizen_id: int
    title: str
    description: Optional[str]
    image_url: str
    latitude: float
    longitude: float
    location_text: Optional[str]
    ai_category: Optional[str]
    ai_confidence: Optional[float]
    priority: str
    recommended_department: Optional[str]
    is_duplicate: bool
    duplicate_of_id: Optional[int]
    status: str
    assigned_officer_id: Optional[int]
    resolution_image_url: Optional[str]
    resolution_notes: Optional[str]
    created_at: datetime

    model_config = {
        "from_attributes": True
    }