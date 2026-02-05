"""
Teacher Grading Module for Murph
Implements module-level teacher scoring based on student ratings and retention time.
"""

from typing import Dict, Any

def compute_teacher_module_score(
    rating_inputs: Dict[str, int],
    watched_time_seconds: int,
    total_module_time_seconds: int
) -> Dict[str, float]:
    """
    Computes a module-level teacher score based on student ratings and retention.
    
    Args:
        rating_inputs: Dict with keys 'overall_rating', 'clarity_rating', 
                      'pace_rating', 'usefulness_rating', 'depth_rating'. 
                      Values should be integers 1-5.
        watched_time_seconds: Time student spent in the session.
        total_module_time_seconds: Total length of the module.
        
    Returns:
        Dict containing raw scores, retention info, and the final module score.
    """
    
    # --- Step 1: Compute Raw Rating Score ---
    # Weights
    w_overall = 0.40
    w_clarity = 0.15
    w_pace = 0.15
    w_usefulness = 0.15
    w_depth = 0.15
    
    # Extract ratings (default to 3 if missing to be safe, though inputs should be validated)
    overall = rating_inputs.get("overall_rating", 3)
    clarity = rating_inputs.get("clarity_rating", 3)
    pace = rating_inputs.get("pace_rating", 3)
    usefulness = rating_inputs.get("usefulness_rating", 3)
    depth = rating_inputs.get("depth_rating", 3)
    
    # Formula: Sum of (Weight * (Rating / 5))
    raw_rating_score = (
        (w_overall * (overall / 5.0)) +
        (w_clarity * (clarity / 5.0)) +
        (w_pace * (pace / 5.0)) +
        (w_usefulness * (usefulness / 5.0)) +
        (w_depth * (depth / 5.0))
    )
    
    # Clamp 0.0 to 1.0 (though formula mathematically guarantees it if inputs are 1-5)
    raw_rating_score = max(0.0, min(1.0, raw_rating_score))
    
    # --- Step 2: Compute Retention Multiplier ---
    if total_module_time_seconds > 0:
        retention_ratio = watched_time_seconds / total_module_time_seconds
    else:
        retention_ratio = 1.0 # Default if unknown duration
        
    # Clamp retention between 0 and 1
    retention_ratio = max(0.0, min(1.0, retention_ratio))
    
    # Determine Multiplier Band
    if retention_ratio < 0.30:
        retention_multiplier = 0.4
    elif retention_ratio < 0.60:
        retention_multiplier = 0.7
    elif retention_ratio < 0.85:
        retention_multiplier = 0.9
    else:
        retention_multiplier = 1.0
        
    # --- Step 3: Final Module Score ---
    final_module_score = raw_rating_score * retention_multiplier
    
    # Clamp final
    final_module_score = max(0.0, min(1.0, final_module_score))
    
    return {
        "raw_rating_score": round(raw_rating_score, 4),
        "retention_ratio": round(retention_ratio, 4),
        "retention_multiplier": retention_multiplier,
        "final_module_score": round(final_module_score, 4)
    }
