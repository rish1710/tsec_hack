from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

# --- Teacher Models ---
class Teacher(BaseModel):
    id: str
    name: str
    bio: str
    expertise: List[str]
    pricing_per_min: float
    created_at: datetime
    avatar: Optional[str] = None

class TeacherFeatureAccess(BaseModel):
    teacher_id: str
    feature_name: str
    is_unlocked: bool
    unlocked_at: Optional[datetime] = None

# --- Video & Course Models ---
# Note: Course is already in main.py, but we might redefine or import. 
# For simplicity in this file, we focus on new Video structs.

class Video(BaseModel):
    id: str
    course_id: str
    title: str
    duration_seconds: int
    order_index: int
    is_published: bool
    thumbnail_url: Optional[str] = None
    views: int = 0
    avg_retention: float = 0.0

class VideoAnalyticsPoint(BaseModel):
    timestamp_second: int
    retention_percentage: float
    active_viewers: int
    revenue_realized_percentage: float  # Actual revenue based on retention
    revenue_projected_percentage: float  # Perfect U-curve (0->100)

class VideoAnalyticsResponse(BaseModel):
    video_id: str
    timeline: List[VideoAnalyticsPoint]
    summary_text: str

class FeatureAccessResponse(BaseModel):
    feature_name: str
    is_unlocked: bool
    message: str

# --- Wallet & Payment Models ---
class WalletTransaction(BaseModel):
    id: str
    user_id: str
    transaction_type: str  # "add_funds", "session_payment", "refund"
    amount: float
    balance_after: float
    description: str
    created_at: datetime

class WalletBalance(BaseModel):
    user_id: str
    balance: float
    last_updated: datetime

class AddFundsRequest(BaseModel):
    user_id: str
    amount: float

class PaymentSummary(BaseModel):
    session_id: str
    session_duration_seconds: int
    cost_per_minute: float
    total_cost: float
    refund_amount: float
    final_payment: float

# --- Session Feedback Models ---
class SessionFeedback(BaseModel):
    session_id: str
    user_id: str
    teacher_id: str
    rating: int  # 1-5 stars
    feedback_answers: dict  # {"quality": 5, "clarity": 4, "pace": 5, "helpfulness": 5}
    submitted_at: datetime

class FeedbackSubmitRequest(BaseModel):
    session_id: str
    user_id: str
    teacher_id: str
    rating: int
    feedback_answers: dict

