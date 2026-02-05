from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
import datetime

app = FastAPI(title="Murph Backend")

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For demo purposes, allow all. In production, specify frontend URL.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Data Models ---

class ChatRequest(BaseModel):
    message: str

class ModuleRecommendation(BaseModel):
    module_id: str
    title: str
    estimated_minutes: int
    estimated_cost: float

class ChatResponse(BaseModel):
    intent: str
    field: str
    recommended_modules: List[ModuleRecommendation]
    bundle_offer: Optional[str] = None
    explanation: str

class SessionStartRequest(BaseModel):
    user_id: str
    module_id: str

class SessionStartResponse(BaseModel):
    session_id: str
    start_time: str

class SessionEndRequest(BaseModel):
    session_id: str

class SessionEndResponse(BaseModel):
    session_id: str
    watched_minutes: float
    total_module_time: float
    watch_ratio: float
    amount_charged: float
    amount_refunded: float
    engagement_score: float
    credibility_weight: str

class FeedbackRequest(BaseModel):
    session_id: str
    rating: Optional[int] = None
    reflection: Optional[str] = None

class Course(BaseModel):
    id: str
    title: str
    category: str
    description: str
    duration_minutes: int
    price_per_minute: float
    estimated_cost: float
    teacher: str
    teacher_avatar: Optional[str] = None
    level: str
    prerequisites: List[str]
    syllabus: List[str]
    rating: float
    students_enrolled: int
    tags: List[str]

# --- Course Database ---
COURSES_DB = {
    # AI/ML Courses
    "transformers-101": {
        "id": "transformers-101",
        "title": "Transformers Explained",
        "category": "AI/ML",
        "description": "Deep dive into transformer architecture, the foundation of modern NLP models like GPT and BERT. Learn attention mechanisms, self-attention, and how transformers revolutionized AI.",
        "duration_minutes": 45,
        "price_per_minute": 5.0,
        "estimated_cost": 225.0,
        "teacher": "Dr. Priya Sharma",
        "teacher_avatar": None,
        "level": "Intermediate",
        "prerequisites": ["Python Basics", "Neural Networks Fundamentals"],
        "syllabus": ["Attention Mechanism", "Self-Attention", "Multi-Head Attention", "Positional Encoding", "Transformer Architecture"],
        "rating": 4.8,
        "students_enrolled": 1250,
        "tags": ["NLP", "Deep Learning", "Transformers", "AI"]
    },
    "rl-intro": {
        "id": "rl-intro",
        "title": "Reinforcement Learning Intro",
        "category": "AI/ML",
        "description": "Introduction to reinforcement learning concepts, Q-learning, policy gradients, and real-world applications in robotics and game AI.",
        "duration_minutes": 60,
        "price_per_minute": 5.0,
        "estimated_cost": 300.0,
        "teacher": "Prof. Arjun Patel",
        "teacher_avatar": None,
        "level": "Intermediate",
        "prerequisites": ["Python Programming", "Probability & Statistics"],
        "syllabus": ["Markov Decision Processes", "Q-Learning", "Policy Gradients", "Deep Q-Networks", "Applications"],
        "rating": 4.7,
        "students_enrolled": 980,
        "tags": ["RL", "AI", "Machine Learning", "Robotics"]
    },
    "ethics-ai": {
        "id": "ethics-ai",
        "title": "Ethics in AI",
        "category": "AI/ML",
        "description": "Explore ethical considerations in AI development, bias in machine learning, fairness, accountability, and responsible AI practices.",
        "duration_minutes": 30,
        "price_per_minute": 4.0,
        "estimated_cost": 120.0,
        "teacher": "Dr. Meera Reddy",
        "teacher_avatar": None,
        "level": "Beginner",
        "prerequisites": [],
        "syllabus": ["AI Bias", "Fairness in ML", "Privacy Concerns", "Accountability", "Responsible AI"],
        "rating": 4.9,
        "students_enrolled": 2100,
        "tags": ["Ethics", "AI", "Responsible AI", "Bias"]
    },
    
    # Python Courses
    "python-fundamentals": {
        "id": "python-fundamentals",
        "title": "Python Fundamentals",
        "category": "Python",
        "description": "Master Python basics from scratch. Learn variables, data types, control flow, functions, and object-oriented programming.",
        "duration_minutes": 50,
        "price_per_minute": 4.0,
        "estimated_cost": 200.0,
        "teacher": "Rahul Verma",
        "teacher_avatar": None,
        "level": "Beginner",
        "prerequisites": [],
        "syllabus": ["Variables & Data Types", "Control Flow", "Functions", "OOP Basics", "File Handling"],
        "rating": 4.6,
        "students_enrolled": 3500,
        "tags": ["Python", "Programming", "Beginner", "Fundamentals"]
    },
    "advanced-python": {
        "id": "advanced-python",
        "title": "Advanced Python Concepts",
        "category": "Python",
        "description": "Take your Python skills to the next level with decorators, generators, context managers, metaclasses, and async programming.",
        "duration_minutes": 55,
        "price_per_minute": 5.0,
        "estimated_cost": 275.0,
        "teacher": "Sneha Gupta",
        "teacher_avatar": None,
        "level": "Advanced",
        "prerequisites": ["Python Fundamentals", "OOP Concepts"],
        "syllabus": ["Decorators", "Generators", "Context Managers", "Metaclasses", "Async/Await"],
        "rating": 4.8,
        "students_enrolled": 1800,
        "tags": ["Python", "Advanced", "Programming", "Async"]
    },
    "python-data-science": {
        "id": "python-data-science",
        "title": "Python for Data Science",
        "category": "Python",
        "description": "Learn Python libraries for data science: NumPy, Pandas, Matplotlib, and Scikit-learn. Perfect for aspiring data scientists.",
        "duration_minutes": 60,
        "price_per_minute": 5.0,
        "estimated_cost": 300.0,
        "teacher": "Dr. Amit Kumar",
        "teacher_avatar": None,
        "level": "Intermediate",
        "prerequisites": ["Python Fundamentals"],
        "syllabus": ["NumPy Arrays", "Pandas DataFrames", "Data Visualization", "Scikit-learn Basics", "Real Projects"],
        "rating": 4.7,
        "students_enrolled": 2200,
        "tags": ["Python", "Data Science", "NumPy", "Pandas"]
    },
    
    # Cybersecurity Courses
    "cyber-fundamentals": {
        "id": "cyber-fundamentals",
        "title": "Cybersecurity Fundamentals",
        "category": "Cybersecurity",
        "description": "Introduction to cybersecurity principles, threat landscape, security best practices, and common attack vectors.",
        "duration_minutes": 40,
        "price_per_minute": 5.0,
        "estimated_cost": 200.0,
        "teacher": "Vikram Singh",
        "teacher_avatar": None,
        "level": "Beginner",
        "prerequisites": [],
        "syllabus": ["Security Principles", "Threat Landscape", "Common Attacks", "Defense Strategies", "Best Practices"],
        "rating": 4.7,
        "students_enrolled": 1600,
        "tags": ["Cybersecurity", "Security", "Beginner", "Threats"]
    },
    "network-security": {
        "id": "network-security",
        "title": "Network Security & Protocols",
        "category": "Cybersecurity",
        "description": "Deep dive into network security, encryption protocols, firewalls, VPNs, and securing network infrastructure.",
        "duration_minutes": 50,
        "price_per_minute": 5.0,
        "estimated_cost": 250.0,
        "teacher": "Anjali Desai",
        "teacher_avatar": None,
        "level": "Intermediate",
        "prerequisites": ["Networking Basics", "Cybersecurity Fundamentals"],
        "syllabus": ["Encryption Protocols", "Firewalls", "VPNs", "IDS/IPS", "Network Hardening"],
        "rating": 4.8,
        "students_enrolled": 1200,
        "tags": ["Network Security", "Encryption", "Firewalls", "VPN"]
    },
    "ethical-hacking": {
        "id": "ethical-hacking",
        "title": "Ethical Hacking Basics",
        "category": "Cybersecurity",
        "description": "Learn ethical hacking techniques, penetration testing, vulnerability assessment, and how to think like a hacker to defend systems.",
        "duration_minutes": 55,
        "price_per_minute": 6.0,
        "estimated_cost": 330.0,
        "teacher": "Karan Malhotra",
        "teacher_avatar": None,
        "level": "Advanced",
        "prerequisites": ["Cybersecurity Fundamentals", "Network Security"],
        "syllabus": ["Reconnaissance", "Scanning", "Exploitation", "Post-Exploitation", "Reporting"],
        "rating": 4.9,
        "students_enrolled": 1400,
        "tags": ["Ethical Hacking", "Penetration Testing", "Security", "Hacking"]
    },
    
    # Web Development Courses
    "react-fundamentals": {
        "id": "react-fundamentals",
        "title": "React Fundamentals",
        "category": "Web Development",
        "description": "Master React.js from scratch. Learn components, props, state, hooks, and build modern web applications.",
        "duration_minutes": 45,
        "price_per_minute": 5.0,
        "estimated_cost": 225.0,
        "teacher": "Arjun Patel",
        "teacher_avatar": None,
        "level": "Beginner",
        "prerequisites": ["JavaScript Basics", "HTML/CSS"],
        "syllabus": ["Components", "Props & State", "React Hooks", "Event Handling", "Building Apps"],
        "rating": 4.8,
        "students_enrolled": 2800,
        "tags": ["React", "JavaScript", "Frontend", "Web Development"]
    },
    "nextjs-guide": {
        "id": "nextjs-guide",
        "title": "Next.js Complete Guide",
        "category": "Web Development",
        "description": "Build production-ready web applications with Next.js. Learn server-side rendering, API routes, and deployment.",
        "duration_minutes": 60,
        "price_per_minute": 5.0,
        "estimated_cost": 300.0,
        "teacher": "Neha Kapoor",
        "teacher_avatar": None,
        "level": "Intermediate",
        "prerequisites": ["React Fundamentals", "JavaScript"],
        "syllabus": ["SSR & SSG", "API Routes", "Dynamic Routing", "Optimization", "Deployment"],
        "rating": 4.9,
        "students_enrolled": 1900,
        "tags": ["Next.js", "React", "SSR", "Web Development"]
    },
    "fullstack-dev": {
        "id": "fullstack-dev",
        "title": "Full Stack Development",
        "category": "Web Development",
        "description": "Become a full stack developer. Learn frontend (React), backend (Node.js), databases, and deployment.",
        "duration_minutes": 90,
        "price_per_minute": 5.0,
        "estimated_cost": 450.0,
        "teacher": "Rohan Mehta",
        "teacher_avatar": None,
        "level": "Advanced",
        "prerequisites": ["React Fundamentals", "JavaScript", "Databases"],
        "syllabus": ["Frontend Development", "Backend APIs", "Database Design", "Authentication", "Deployment"],
        "rating": 4.7,
        "students_enrolled": 1500,
        "tags": ["Full Stack", "React", "Node.js", "Web Development"]
    },
    
    # Data Science Courses
    "data-analysis-python": {
        "id": "data-analysis-python",
        "title": "Data Analysis with Python",
        "category": "Data Science",
        "description": "Learn data analysis techniques using Python. Master data cleaning, exploration, and visualization with real datasets.",
        "duration_minutes": 50,
        "price_per_minute": 5.0,
        "estimated_cost": 250.0,
        "teacher": "Dr. Priya Sharma",
        "teacher_avatar": None,
        "level": "Intermediate",
        "prerequisites": ["Python Fundamentals"],
        "syllabus": ["Data Cleaning", "Exploratory Analysis", "Statistical Analysis", "Visualization", "Real Projects"],
        "rating": 4.8,
        "students_enrolled": 2400,
        "tags": ["Data Analysis", "Python", "Data Science", "Analytics"]
    },
    "statistics-data-science": {
        "id": "statistics-data-science",
        "title": "Statistics for Data Science",
        "category": "Data Science",
        "description": "Master statistical concepts essential for data science: probability, hypothesis testing, regression, and inference.",
        "duration_minutes": 45,
        "price_per_minute": 5.0,
        "estimated_cost": 225.0,
        "teacher": "Prof. Suresh Iyer",
        "teacher_avatar": None,
        "level": "Intermediate",
        "prerequisites": ["Basic Mathematics"],
        "syllabus": ["Probability", "Hypothesis Testing", "Regression Analysis", "Statistical Inference", "Applications"],
        "rating": 4.7,
        "students_enrolled": 1700,
        "tags": ["Statistics", "Data Science", "Probability", "Analytics"]
    },
    "data-visualization": {
        "id": "data-visualization",
        "title": "Data Visualization Mastery",
        "category": "Data Science",
        "description": "Create compelling data visualizations using Python (Matplotlib, Seaborn, Plotly) and best practices in visual storytelling.",
        "duration_minutes": 40,
        "price_per_minute": 5.0,
        "estimated_cost": 200.0,
        "teacher": "Kavya Nair",
        "teacher_avatar": None,
        "level": "Beginner",
        "prerequisites": ["Python Basics"],
        "syllabus": ["Matplotlib Basics", "Seaborn Advanced", "Plotly Interactive", "Design Principles", "Storytelling"],
        "rating": 4.9,
        "students_enrolled": 2000,
        "tags": ["Data Visualization", "Python", "Matplotlib", "Data Science"]
    }
}

# --- In-Memory Storage (Simulation) ---
sessions = {}

# --- Endpoints ---

@app.get("/")
def read_root():
    return {"message": "Murph API is running"}

@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    # Enhanced rule-based logic for demo (Murph Chatbot Model 1)
    message = request.message.lower()
    
    # AI/ML Detection
    if "ai" in message or "ml" in message or "machine learning" in message or "artificial intelligence" in message:
        return {
            "intent": "upskill",
            "field": "AI/ML",
            "recommended_modules": [
                {"module_id": "transformers-101", "title": "Transformers Explained", "estimated_minutes": 45, "estimated_cost": 225.0},
                {"module_id": "rl-intro", "title": "Reinforcement Learning Intro", "estimated_minutes": 60, "estimated_cost": 300.0},
                {"module_id": "ethics-ai", "title": "Ethics in AI", "estimated_minutes": 30, "estimated_cost": 150.0}
            ],
            "bundle_offer": "AI Mastery Bundle - All 3 modules for Rs. 575 (15% off)",
            "explanation": "Based on your interest in AI/ML, these modules cover key foundations from transformers to ethics. The bundle offers the best value for a comprehensive start."
        }
    
    # Python Detection
    elif "python" in message or "programming" in message or "coding" in message:
        return {
            "intent": "upskill",
            "field": "Python",
            "recommended_modules": [
                {"module_id": "python-fundamentals", "title": "Python Fundamentals", "estimated_minutes": 50, "estimated_cost": 200.0},
                {"module_id": "advanced-python", "title": "Advanced Python Concepts", "estimated_minutes": 55, "estimated_cost": 275.0},
                {"module_id": "python-data-science", "title": "Python for Data Science", "estimated_minutes": 60, "estimated_cost": 300.0}
            ],
            "bundle_offer": "Python Complete Path - All 3 modules for Rs. 660 (15% off)",
            "explanation": "perfect! i've curated a python learning path from basics to advanced concepts and data science applications."
        }
    
    # Cybersecurity Detection
    elif "cyber" in message or "security" in message or "hacking" in message or "ethical" in message:
        return {
            "intent": "upskill",
            "field": "Cybersecurity",
            "recommended_modules": [
                {"module_id": "cyber-fundamentals", "title": "Cybersecurity Fundamentals", "estimated_minutes": 40, "estimated_cost": 200.0},
                {"module_id": "network-security", "title": "Network Security & Protocols", "estimated_minutes": 50, "estimated_cost": 250.0},
                {"module_id": "ethical-hacking", "title": "Ethical Hacking Basics", "estimated_minutes": 55, "estimated_cost": 330.0}
            ],
            "bundle_offer": "Security Expert Bundle - All 3 modules for Rs. 680 (15% off)",
            "explanation": "great choice! cybersecurity is crucial. these modules will take you from fundamentals to ethical hacking practices."
        }
    
    # Web Development Detection
    elif "web" in message or "react" in message or "javascript" in message or "frontend" in message or "backend" in message:
        return {
            "intent": "upskill",
            "field": "Web Development",
            "recommended_modules": [
                {"module_id": "react-fundamentals", "title": "React Fundamentals", "estimated_minutes": 45, "estimated_cost": 225.0},
                {"module_id": "nextjs-guide", "title": "Next.js Complete Guide", "estimated_minutes": 60, "estimated_cost": 300.0},
                {"module_id": "fullstack-dev", "title": "Full Stack Development", "estimated_minutes": 90, "estimated_cost": 450.0}
            ],
            "bundle_offer": "Web Dev Master Bundle - All 3 modules for Rs. 745 (15% off)",
            "explanation": "excellent! modern web development is in high demand. these modules cover react, next.js, and full-stack development."
        }
    
    # Data Science Detection
    elif "data" in message or "analytics" in message or "statistics" in message:
        return {
            "intent": "upskill",
            "field": "Data Science",
            "recommended_modules": [
                {"module_id": "data-analysis-python", "title": "Data Analysis with Python", "estimated_minutes": 50, "estimated_cost": 250.0},
                {"module_id": "statistics-data-science", "title": "Statistics for Data Science", "estimated_minutes": 45, "estimated_cost": 225.0},
                {"module_id": "data-visualization", "title": "Data Visualization Mastery", "estimated_minutes": 40, "estimated_cost": 200.0}
            ],
            "bundle_offer": "Data Science Starter Pack - All 3 modules for Rs. 575 (15% off)",
            "explanation": "data science is a powerful skill! these modules will help you analyze, understand, and visualize data effectively."
        }
    
    else:
        # Default fallback
        return {
            "intent": "general_inquiry",
            "field": "General",
            "recommended_modules": [],
            "explanation": "I'm here to help you find the perfect learning modules! I can recommend courses in:\n\n• AI/ML & Machine Learning\n• Python Programming\n• Cybersecurity\n• Web Development\n• Data Science\n\nWhat interests you?"
        }

@app.post("/session/start", response_model=SessionStartResponse)
def start_session(request: SessionStartRequest):
    session_id = f"sess_{random.randint(1000, 9999)}"
    start_time = datetime.datetime.now().isoformat()
    sessions[session_id] = {
        "user_id": request.user_id,
        "module_id": request.module_id,
        "start_time": start_time,
        "status": "active"
    }
    return {"session_id": session_id, "start_time": start_time}

@app.post("/session/end", response_model=SessionEndResponse)
def end_session(request: SessionEndRequest):
    session_id = request.session_id
    if session_id not in sessions:
        raise HTTPException(status_code=404, detail="Session not found")
    
    # --- SIMULATION INPUTS (Fixed for Demo) ---
    # Scenario: Student starts, watches 70%, revisits once, takes quiz.
    watched_minutes = 31.5 # Simulated (70% of 45 mins)
    total_module_time = 45.0 # Real metadata
    revisit_count = 1 # Simulated
    quiz_score_normalized = 0.8 # Simulated
    active_watch_ratio = 0.9 # Simulated
    quiz_attempt_count = 2 # Simulated
    
    # --- REAL CALCULATIONS ---
    watch_ratio = watched_minutes / total_module_time
    
    # Cost Logic (Simple linear for demo)
    cost_per_minute = 0.5 
    full_price = total_module_time * cost_per_minute
    
    # Refund Logic (Partial refund if early exit, but handled gracefully)
    # If watch_ratio < 0.8, refund remaining.
    if watch_ratio < 1.0:
        amount_charged = watched_minutes * cost_per_minute
        amount_refunded = full_price - amount_charged
    else:
        amount_charged = full_price
        amount_refunded = 0.0

    # Engagement Score Calculation (Model 2)
    # Formula: 0.45 * watch_ratio + 0.25 * quiz_score_normalized + 0.15 * revisit_factor + 0.15 * active_watch_ratio
    # Revisit factor: normalized to 0-1 (1 revisit is good, say 0.8)
    revisit_factor = min(1.0, revisit_count * 0.5 + 0.5) 
    
    engagement_score = (
        0.45 * watch_ratio + 
        0.25 * quiz_score_normalized + 
        0.15 * revisit_factor + 
        0.15 * active_watch_ratio
    )
    
    credibility_weight = "medium"
    if engagement_score > 0.75:
        credibility_weight = "high"
    elif engagement_score < 0.4:
        credibility_weight = "low"
        
    sessions[session_id].update({
        "status": "completed",
        "engagement_score": engagement_score,
        "credibility_weight": credibility_weight,
        "watched_minutes": watched_minutes
    })

    return {
        "session_id": session_id,
        "watched_minutes": watched_minutes,
        "total_module_time": total_module_time,
        "watch_ratio": watch_ratio,
        "amount_charged": round(amount_charged, 2),
        "amount_refunded": round(amount_refunded, 2),
        "engagement_score": round(engagement_score, 2),
        "credibility_weight": credibility_weight
    }

@app.post("/feedback")
def submit_feedback(request: FeedbackRequest):
    # Just verify session exists and log it
    if request.session_id not in sessions:
        raise HTTPException(status_code=404, detail="Session not found")
    
    return {"status": "received", "message": "Feedback integrated into credibility engine."}

@app.get("/student/history")
def get_student_history():
    # Return simulated session history
    return {
        "sessions": [
            {
                "id": 1,
                "title": "React Fundamentals",
                "teacher": "Arjun Patel",
                "date": "Feb 3, 2026",
                "duration": 45,
                "cost": 225,
            },
            {
                "id": 2,
                "title": "CSS Grid Mastery",
                "teacher": "Priya Sharma",
                "date": "Feb 1, 2026",
                "duration": 30,
                "cost": 150,
            },
            {
                "id": 3,
                "title": "Node.js Basics",
                "teacher": "Rahul Verma",
                "date": "Jan 30, 2026",
                "duration": 60,
                "cost": 360,
            },
            {
                "id": 4,
                "title": "TypeScript Introduction",
                "teacher": "Sneha Gupta",
                "date": "Jan 28, 2026",
                "duration": 40,
                "cost": 280,
            },
        ]
    }

@app.get("/student/sessions")
def get_available_sessions():
    # Return simulated available sessions
    return {
        "sessions": [
            {
                "id": 1,
                "title": "Advanced JavaScript Concepts",
                "teacher": "Rahul Verma",
                "rating": 4.9,
                "pricePerMin": 6,
                "topics": ["Closures", "Prototypes", "Async/Await"],
            },
            {
                "id": 2,
                "title": "Data Structures & Algorithms",
                "teacher": "Sneha Gupta",
                "rating": 4.8,
                "pricePerMin": 7,
                "topics": ["Arrays", "Trees", "Graphs"],
            },
            {
                "id": 3,
                "title": "UI/UX Design Principles",
                "teacher": "Amit Kumar",
                "rating": 4.7,
                "pricePerMin": 5,
                "topics": ["Typography", "Color Theory", "Layouts"],
            },
        ]
    }

@app.get("/teacher/dashboard")
def get_teacher_dashboard():
    # Return simulated aggregated stats
    return {
        "engagement_band": "High Performing",
        "credibility_weighted_average_rating": 4.7,
        "trend_summary": "Students are engaging deeply with 'Transformers Explained'. High active watch ratios."
    }

# --- Course Endpoints ---

@app.get("/courses")
def get_all_courses():
    """Get all available courses"""
    return {"courses": list(COURSES_DB.values())}

@app.get("/courses/{course_id}")
def get_course(course_id: str):
    """Get a specific course by ID"""
    if course_id not in COURSES_DB:
        raise HTTPException(status_code=404, detail="Course not found")
    return COURSES_DB[course_id]

@app.get("/courses/category/{category}")
def get_courses_by_category(category: str):
    """Get all courses in a specific category"""
    courses = [course for course in COURSES_DB.values() if course["category"].lower() == category.lower()]
    if not courses:
        return {"courses": [], "message": f"No courses found in category: {category}"}
    return {"courses": courses}


# Link new models
from models import Teacher, Video, VideoAnalyticsPoint, VideoAnalyticsResponse, TeacherFeatureAccess, FeatureAccessResponse

# --- Teacher Databases (Mock) ---
TEACHERS_DB = {
    "1": {
        "id": "1",
        "name": "Arjun Patel",
        "bio": "Senior React Developer with 10 years of experience. I simplify complex UI patterns.",
        "expertise": ["React", "JavaScript", "Frontend"],
        "pricing_per_min": 5.0,
        "created_at": datetime.datetime.now()
    }
}

VIDEOS_DB = [
    {
        "id": "vid_101",
        "course_id": "react-fundamentals",
        "title": "Understanding Props & State",
        "duration_seconds": 600,
        "order_index": 1,
        "is_published": True,
        "views": 1542,
        "avg_retention": 0.85
    },
    {
        "id": "vid_102",
        "course_id": "react-fundamentals",
        "title": "React Hooks Deep Dive",
        "duration_seconds": 850,
        "order_index": 2,
        "is_published": True,
        "views": 1205,
        "avg_retention": 0.72
    },
    {
        "id": "vid_103",
        "course_id": "react-fundamentals",
        "title": "Context API vs Redux",
        "duration_seconds": 1200,
        "order_index": 3,
        "is_published": True,
        "views": 980,
        "avg_retention": 0.45
    }
]

FEATURE_ACCESS_DB = {
    "1": {"personalized_quiz": False}  # Default Locked
}

# --- Teacher Endpoints ---

@app.get("/teacher/videos", response_model=List[Video])
def get_teacher_videos():
    # Return all videos for demo (mocked as if logged-in teacher owns them)
    return VIDEOS_DB

@app.get("/teacher/analytics/{video_id}", response_model=VideoAnalyticsResponse)
def get_video_analytics(video_id: str):
    # Mock Analytics Logic
    video = next((v for v in VIDEOS_DB if v["id"] == video_id), None)
    if not video:
        raise HTTPException(status_code=404, detail="Video not found")
        
    duration = video["duration_seconds"]
    timeline = []
    
    # Generate realistic graph shapes based on video ID to keep it deterministic per video
    # ID ends in '1' -> Good linear decay
    # ID ends in '2' -> "M" shaped (Drop then recover then drop)
    # ID ends in '3' -> Middle skew (Peak in middle)
    
    shape_type = "linear"
    if video_id.endswith("2"):
        shape_type = "m_shape"
    elif video_id.endswith("3"):
        shape_type = "middle_skew"
        
    current_retention = 100.0
    active_viewers = video["views"]
    
    # 20 data points for the timeline
    num_points = 20
    step = duration // num_points
    
    for i in range(num_points + 1):
        t = i * step
        if t > duration: t = duration
        
        progress = i / num_points # 0.0 to 1.0
        
        if shape_type == "m_shape":
             # M-shape: Starts 100, drops at 0.3, peaks at 0.5, drops at 0.7, recovers/plateaus?
             # Let's do: 100 -> 60 (at 0.3) -> 90 (at 0.5) -> 50 (at 0.8) -> 40
             if progress < 0.3:
                 current_retention = 100 - (progress / 0.3) * 40 # Down to 60
             elif progress < 0.5:
                 current_retention = 60 + ((progress - 0.3) / 0.2) * 30 # Up to 90
             elif progress < 0.8:
                 current_retention = 90 - ((progress - 0.5) / 0.3) * 40 # Down to 50
             else:
                 current_retention = 50 - ((progress - 0.8) / 0.2) * 10 # Down to 40
                 
        elif shape_type == "middle_skew":
            # Skewed middle: Starts lower/normal, peaks in middle
            # 100 -> 70 (at 0.2) -> 95 (at 0.6) -> 60 (at 1.0)
            if progress < 0.2:
                 current_retention = 100 - (progress / 0.2) * 30 # Down to 70
            elif progress < 0.6:
                 current_retention = 70 + ((progress - 0.2) / 0.4) * 25 # Up to 95
            else:
                 current_retention = 95 - ((progress - 0.6) / 0.4) * 35 # Down to 60
        else:
            # Linear decay with noise
            decay = random.uniform(0.5, 3.0)
            current_retention = max(10.0, 100.0 - (progress * 100 * 0.6)) # Decays to ~40%
            
        # Add some noise
        current_retention += random.uniform(-2, 2)
        current_retention = min(100.0, max(0.0, current_retention))

        # Revenue Realization (Simplistic Accumulation)
        # ACTUAL: influenced by retention dropoff
        revenue_realized = (progress * 100) * (current_retention / 100.0)
        revenue_realized = min(100.0, revenue_realized)
        
        # PROJECTED: Perfect U-curve (0% at start -> 100% at end)
        revenue_projected = progress * 100.0
        
        timeline.append({
            "timestamp_second": t,
            "retention_percentage": round(current_retention, 1),
            "active_viewers": int(active_viewers * (current_retention / 100)),
            "revenue_realized_percentage": round(revenue_realized, 1),
            "revenue_projected_percentage": round(revenue_projected, 1)
        })
        
    if shape_type == "m_shape":
        summary = "Mixed engagement. Regained attention mid-session but dropped off later."
    elif shape_type == "middle_skew":
        summary = "Strong middle-section performance. Key concepts resonated well."
    else:
        summary = "Steady retention decay observed. consider breaking content into smaller chunks."
    
    return {
        "video_id": video_id,
        "timeline": timeline,
        "summary_text": summary
    }

@app.get("/teacher/features")
def get_teacher_features():
    # For demo, use ID "1"
    features = FEATURE_ACCESS_DB.get("1", {})
    return {
        "features": [
            {
                "feature_name": "Personalized Custom Quiz",
                "is_unlocked": features.get("personalized_quiz", False),
                "message": "Unlock AI-generated quizzes tailored to your teaching style."
            }
        ]
    }

# --- Wallet & Payment Endpoints ---

# In-memory wallet storage (demo)
WALLET_DB = {"demo_user": 500.0}  # user_id -> balance
TRANSACTIONS_DB = {
    "demo_user": [
        {
            "id": "txn_init",
            "user_id": "demo_user",
            "transaction_type": "add_funds",
            "amount": 500.0,
            "balance_after": 500.0,
            "description": "Initial wallet balance",
            "created_at": datetime.datetime.now().isoformat()
        }
    ]
}  # user_id -> [transactions]

@app.get("/wallet/balance/{user_id}")
def get_wallet_balance(user_id: str):
    balance = WALLET_DB.get(user_id, 500.0)  # Default Rs. 500
    return {
        "user_id": user_id,
        "balance": balance,
        "last_updated": datetime.datetime.now().isoformat()
    }

@app.post("/wallet/add-funds")
def add_funds(request: dict):
    user_id = request["user_id"]
    amount = request["amount"]
    
    # Update balance
    current_balance = WALLET_DB.get(user_id, 500.0)
    new_balance = current_balance + amount
    WALLET_DB[user_id] = new_balance
    
    # Record transaction
    transaction = {
        "id": f"txn_{random.randint(1000, 9999)}",
        "user_id": user_id,
        "transaction_type": "add_funds",
        "amount": amount,
        "balance_after": new_balance,
        "description": f"Added Rs. {amount} to wallet",
        "created_at": datetime.datetime.now().isoformat()
    }
    
    if user_id not in TRANSACTIONS_DB:
        TRANSACTIONS_DB[user_id] = []
    TRANSACTIONS_DB[user_id].insert(0, transaction)
    
    return {"success": True, "new_balance": new_balance, "transaction": transaction}

@app.get("/wallet/transactions/{user_id}")
def get_transactions(user_id: str, limit: int = 10):
    transactions = TRANSACTIONS_DB.get(user_id, [])
    return {"transactions": transactions[:limit]}

@app.post("/session/end-with-payment")
def end_session_with_payment(request: dict):
    session_id = request["session_id"]
    user_id = request["user_id"]
    duration_seconds = request.get("duration_seconds", 600)  # 10 min default
    cost_per_minute = 5.0
    
    # Calculate costs
    duration_minutes = duration_seconds / 60
    total_cost = duration_minutes * cost_per_minute
    refund_amount = 0.0  # No refund for completed sessions
    final_payment = total_cost - refund_amount
    
    # Deduct from wallet
    current_balance = WALLET_DB.get(user_id, 500.0)
    new_balance = current_balance - final_payment
    WALLET_DB[user_id] = new_balance
    
    # Record transaction
    transaction = {
        "id": f"txn_{random.randint(1000, 9999)}",
        "user_id": user_id,
        "transaction_type": "session_payment",
        "amount": -final_payment,
        "balance_after": new_balance,
        "description": f"Session payment for {duration_minutes:.1f} min",
        "created_at": datetime.datetime.now().isoformat()
    }
    
    if user_id not in TRANSACTIONS_DB:
        TRANSACTIONS_DB[user_id] = []
    TRANSACTIONS_DB[user_id].insert(0, transaction)
    
    return {
        "session_id": session_id,
        "session_duration_seconds": duration_seconds,
        "cost_per_minute": cost_per_minute,
        "total_cost": total_cost,
        "refund_amount": refund_amount,
        "final_payment": final_payment,
        "new_balance": new_balance,
        "transaction": transaction
    }

# --- Feedback Endpoints ---

FEEDBACK_DB = []  # List of feedback submissions

@app.post("/feedback/submit")
def submit_feedback(request: dict):
    feedback = {
        "session_id": request["session_id"],
        "user_id": request["user_id"],
        "teacher_id": request.get("teacher_id", "teacher_1"),
        "rating": request["rating"],
        "feedback_answers": request["feedback_answers"],
        "submitted_at": datetime.datetime.now().isoformat()
    }
    
    FEEDBACK_DB.append(feedback)
    
    return {"success": True, "message": "Feedback submitted successfully"}

