"""
In-memory session manager for tracking active teaching sessions
"""
import time
from typing import Dict, Optional
from datetime import datetime
import logging
from services.teacher_grading import compute_teacher_module_score

logger = logging.getLogger(__name__)

class SessionManager:
    def __init__(self):
        # In-memory storage: {session_id: session_data}
        self.sessions: Dict[str, Dict] = {}
        logger.info("Session Manager initialized")

    def process_feedback(self, session_id: str, rating_inputs: Dict, feedback_note: str = "") -> Dict:
        """Process feedback and compute teacher score"""
        session = self.sessions.get(session_id)
        if not session:
            return None
            
        # Get duration stats
        watched = session.get("elapsed_seconds", 0)
        total = session.get("total_duration_seconds", 2700)
        
        # Compute Score
        grading_result = compute_teacher_module_score(
            rating_inputs,
            watched,
            total
        )
        
        # Link result to session
        session["grading"] = grading_result
        session["feedback_note"] = feedback_note
        
        return grading_result

    def create_session(
        self,
        session_id: str,
        intent_id: str,
        locked_amount: float,
        rate_per_minute: float,
        user_id: str = "student_1",
        total_duration_seconds: int = 2700 
    ) -> Dict:
        """Create a new session"""
        session_data = {
            "session_id": session_id,
            "intent_id": intent_id,
            "locked_amount": locked_amount,
            "rate_per_minute": rate_per_minute,
            "user_id": user_id,
            "total_duration_seconds": total_duration_seconds,
            "start_time": time.time(),
            "end_time": None,
            "status": "active",
            "elapsed_seconds": 0,
            "teacher": "Guitar Master Pro",  # Hardcoded
            "student": user_id,
            "session_title": "Live Teaching Session"
        }
        self.sessions[session_id] = session_data
        logger.info(f"Session created: {session_id} | Intent: {intent_id} | User: {user_id}")
        return session_data

    def get_session(self, session_id: str) -> Optional[Dict]:
        """Get session details"""
        return self.sessions.get(session_id)

    def update_session_status(self, session_id: str) -> Optional[Dict]:
        """Update session with current elapsed time"""
        session = self.sessions.get(session_id)
        if not session:
            return None

        if session["status"] == "active":
            session["elapsed_seconds"] = int(time.time() - session["start_time"])

        return session

    def end_session(self, session_id: str) -> Optional[Dict]:
        """End a session and calculate final costs"""
        session = self.sessions.get(session_id)
        if not session:
            return None

        session["end_time"] = time.time()
        session["status"] = "completed"
        session["elapsed_seconds"] = int(session["end_time"] - session["start_time"])

        # New Formula: Refund based on un-watched portion of total duration
        # Refund = (1 - (time_watched / total_time)) * total_amount
        
        elapsed = session["elapsed_seconds"]
        total_duration = session.get("total_duration_seconds", 2700)
        total_amount = session["locked_amount"]
        
        # Avoid division by zero
        if total_duration <= 0:
            total_duration = 2700
            
        ratio_watched = elapsed / total_duration
        
        # Cap ratio at 1.0 (can't charge more than total)
        if ratio_watched > 1.0:
            ratio_watched = 1.0
            
        amount_charged = round(total_amount * ratio_watched, 2)
        amount_refunded = round(total_amount - amount_charged, 2)

        session["elapsed_minutes"] = round(elapsed / 60.0, 2)
        session["amount_charged"] = amount_charged
        session["amount_refunded"] = amount_refunded

        logger.info(f"Session ended: {session_id} | Duration: {session['elapsed_minutes']}m | Charged: ${amount_charged} | Refunded: ${amount_refunded}")
        return session

    def get_all_sessions(self) -> Dict[str, Dict]:
        """Get all sessions (for debugging)"""
        return self.sessions
