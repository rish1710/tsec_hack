
import json
import os
import datetime
from typing import Dict, List, Any, Optional
import logging

logger = logging.getLogger(__name__)

class PersistenceManager:
    def __init__(self, data_dir: str = "data"):
        self.data_dir = data_dir
        self.users_file = os.path.join(data_dir, "users.json")
        self.chat_file = os.path.join(data_dir, "chat.json")
        
        # Ensure data directory exists
        os.makedirs(data_dir, exist_ok=True)
        
        self.users_data = self._load_json(self.users_file)
        self.chat_data = self._load_json(self.chat_file)

    def _load_json(self, filepath: str) -> Dict:
        if not os.path.exists(filepath):
            return {}
        try:
            with open(filepath, "r") as f:
                return json.load(f)
        except Exception as e:
            logger.error(f"Failed to load {filepath}: {e}")
            return {}

    def _save_json(self, filepath: str, data: Dict):
        try:
            with open(filepath, "w") as f:
                json.dump(data, f, indent=4)
        except Exception as e:
            logger.error(f"Failed to save {filepath}: {e}")

    # --- Wallet / User Methods ---
    
    def get_user_balance(self, user_id: str) -> float:
        # Default balance is 0.0 if new user
        user = self.users_data.get(user_id, {})
        return user.get("balance", 0.0)

    def get_user_stats(self, user_id: str) -> Dict[str, float]:
        user = self.users_data.get(user_id, {})
        txns = user.get("transactions", [])
        
        total_added = 0.0
        total_spent = 0.0
        
        for t in txns:
            amt = float(t.get("amount", 0))
            if amt > 0:
                total_added += amt
            else:
                total_spent += abs(amt)
                
        return {
            "balance": user.get("balance", 0.0),
            "total_added": round(total_added, 2),
            "total_spent": round(total_spent, 2)
        }

    def add_transaction(self, user_id: str, amount: float, txn_type: str, description: str):
        """
        Add a transaction and update balance.
        Positive amount adds to balance, negative subtracts.
        """
        if user_id not in self.users_data:
            self.users_data[user_id] = {"balance": 0.0, "transactions": []}
            
        user = self.users_data[user_id]
        
        # Update balance
        user["balance"] = round(user["balance"] + amount, 2)
        
        # Record transaction
        txn = {
            "id": f"txn_{len(user.get('transactions', [])) + 1}_{datetime.datetime.now().timestamp()}",
            "amount": amount,
            "transaction_type": txn_type,
            "description": description,
            "balance_after": user["balance"],
            "created_at": datetime.datetime.now().isoformat()
        }
        
        if "transactions" not in user:
            user["transactions"] = []
            
        # Insert at beginning (newest first)
        user["transactions"].insert(0, txn)
        
        self._save_json(self.users_file, self.users_data)
        return user["balance"]

    def get_transactions(self, user_id: str, limit: int = 10) -> List[Dict]:
        user = self.users_data.get(user_id)
        if not user or "transactions" not in user:
            return []
        return user["transactions"][:limit]
        
    # --- Chat Methods ---
    
    def get_chat_history(self, user_id: str) -> List[Dict]:
        return self.chat_data.get(user_id, [])

    def append_chat_message(self, user_id: str, sender: str, text: str, recommendations: Optional[List] = None, bundle: Optional[str] = None):
        if user_id not in self.chat_data:
            self.chat_data[user_id] = []
            
        # Determine ID based on existing length
        msg_id = len(self.chat_data[user_id]) + 1
        
        msg = {
            "id": msg_id,
            "sender": sender,
            "text": text,
            "timestamp": datetime.datetime.now().isoformat()
        }
        
        if recommendations:
            msg["recommendations"] = recommendations
        if bundle:
            msg["bundle"] = bundle
            
    # --- Teacher Methods ---

    def get_teacher_stats(self, teacher_id: str) -> Dict:
        # Load fresh or use cached
        teachers_data = self._load_json(os.path.join(self.data_dir, "teachers.json"))
        teacher = teachers_data.get(teacher_id, {})
        return {
            "total_ratings": teacher.get("total_ratings", 0),
            "average_score": teacher.get("average_score", 0.0),
            "total_earnings": teacher.get("total_earnings", 0.0), # Could be sum of sessions
            "reviews": teacher.get("reviews", [])
        }

    def add_teacher_rating(self, teacher_id: str, score_data: Dict, feedback_note: Optional[str] = None, session_id: str = None, course_title: str = None):
        filepath = os.path.join(self.data_dir, "teachers.json")
        teachers_data = self._load_json(filepath)
        
        if teacher_id not in teachers_data:
            teachers_data[teacher_id] = {
                "total_ratings": 0,
                "average_score": 0.0,
                "raw_scores_sum": 0.0,
                "reviews": [],
                "videos": {} 
            }
            
        teacher = teachers_data[teacher_id]
        
        # Update metrics
        current_total = teacher["total_ratings"]
        current_sum = teacher.get("raw_scores_sum", 0.0)
        
        new_score = score_data["final_module_score"]
        new_sum = current_sum + new_score
        new_total = current_total + 1
        
        teacher["total_ratings"] = new_total
        teacher["raw_scores_sum"] = new_sum
        teacher["average_score"] = round(new_sum / new_total, 4)
        
        # Store detailed review
        review = {
            "score_data": score_data,
            "note": feedback_note,
            "session_id": session_id,
            "course_title": course_title or "Unknown Course",
            "timestamp": datetime.datetime.now().isoformat()
        }
        teacher.get("reviews", []).insert(0, review)
        
        # Aggregate Video Stats
        if course_title:
            vid_key = course_title.lower().replace(" ", "_")
            if "videos" not in teacher:
                teacher["videos"] = {}
                
            if vid_key not in teacher["videos"]:
                teacher["videos"][vid_key] = {
                    "title": course_title,
                    "views": 0,
                    "total_retention": 0.0,
                    "avg_retention": 0.0
                }
                
            vid = teacher["videos"][vid_key]
            vid["views"] += 1
            vid["total_retention"] += score_data["retention_ratio"]
            vid["avg_retention"] = round(vid["total_retention"] / vid["views"], 4)
        
        self._save_json(filepath, teachers_data)
        
        # Add earning to "history" if we were tracking it here, 
        # but earnings are usually derived from transactions. 
        # We'll just track aggregated earnings in teacher object for simplicity if needed.
        
        return teacher
