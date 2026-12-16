from sqlalchemy import Column, Integer, String, Float, Boolean, Text, DateTime, ForeignKey, func
from sqlalchemy.orm import relationship
from backend.database import Base


class User(Base):
    __tablename__ = "users"

    user_id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    phone = Column(String(20), nullable=True)
    
    # Roles: 'citizen', 'admin', 'officer'
    role = Column(String(20), default="citizen", nullable=False)
    
    # Only applicable for officers (e.g., 'Road', 'Waste', 'Drainage', 'Lighting')
    department = Column(String(50), nullable=True)
    
    created_at = Column(DateTime, server_default=func.now())

    # Relationships
    submitted_complaints = relationship("Complaint", foreign_keys="Complaint.citizen_id", back_populates="citizen")
    assigned_complaints = relationship("Complaint", foreign_keys="Complaint.assigned_officer_id", back_populates="officer")


class Complaint(Base):
    __tablename__ = "complaints"

    complaint_id = Column(Integer, primary_key=True, index=True)
    citizen_id = Column(Integer, ForeignKey("users.user_id"), nullable=False)
    
    title = Column(String(150), nullable=False)
    description = Column(Text, nullable=True)
    image_url = Column(String(255), nullable=False)
    
    # Location data
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    location_text = Column(String(255), nullable=True)
    
    # AI Classification (MobileNetV2)
    # Categories: 'road_damage', 'garbage', 'blocked_drain', 'damaged_streetlight'
    ai_category = Column(String(50), nullable=True)
    ai_confidence = Column(Float, nullable=True)
    image_embedding = Column(Text, nullable=True)  # Stored as JSON string for duplicate similarity check
    
    # Rule-based Assessment & Routing
    priority = Column(String(20), default="Medium")  # 'Low', 'Medium', 'High'
    recommended_department = Column(String(100), nullable=True)
    
    # Duplicate Detection
    is_duplicate = Column(Boolean, default=False)
    duplicate_of_id = Column(Integer, ForeignKey("complaints.complaint_id"), nullable=True)
    
    # Workflow & Resolution
    status = Column(String(30), default="Pending")  # 'Pending', 'Assigned', 'In Progress', 'Resolved'
    assigned_officer_id = Column(Integer, ForeignKey("users.user_id"), nullable=True)
    resolution_image_url = Column(String(255), nullable=True)
    resolution_notes = Column(Text, nullable=True)
    
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, onupdate=func.now())

    # Relationships
    citizen = relationship("User", foreign_keys=[citizen_id], back_populates="submitted_complaints")
    officer = relationship("User", foreign_keys=[assigned_officer_id], back_populates="assigned_complaints")