from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
from typing import List, Optional, Dict, Any
import random
import datetime
import os
import uuid
import logging
import re
from dotenv import load_dotenv
from groq import Groq

from finternet_service import FinternetService
from session_manager import SessionManager
from persistence import PersistenceManager

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
# Trigger reload for env update
logger = logging.getLogger(__name__)

app = FastAPI(title="Murph Backend")

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For demo purposes, allow all. In production, specify frontend URL.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Groq client
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
groq_client = Groq(api_key=GROQ_API_KEY) if GROQ_API_KEY else None

# Initialize services
FINTERNET_API_KEY = os.getenv("FINTERNET_API_KEY", "sk_hackathon_3eb5a79c271079186415ba4af695a130")
FINTERNET_BASE_URL = os.getenv("FINTERNET_BASE_URL", "http://localhost:3000")

finternet_service = FinternetService(FINTERNET_API_KEY, FINTERNET_BASE_URL)
session_manager = SessionManager()
persistence_manager = PersistenceManager()

logger.info(f"🚀 Backend initialized with Finternet API: {FINTERNET_BASE_URL}")

# Load video database
COURSES_DB = {}
try:
    with open("video_database.json", "r") as f:
        data = json.load(f)
        for video in data.get("videos", []):
            # Normalize fields to match Course interface
            # Frontend expects: id, title, category, description, duration_minutes, price_per_minute, estimated_cost, teacher, level, prerequisites, syllabus, rating, students_enrolled, tags
            
            # Helper: Parse duration
            duration_str = video.get("duration", "0m")
            total_minutes = 0
            if "h" in duration_str:
                parts = duration_str.split("h")
                total_minutes += int(parts[0].strip()) * 60
                if "m" in parts[1]:
                    total_minutes += int(parts[1].split("m")[0].strip())
            elif "m" in duration_str:
                total_minutes = int(duration_str.split("m")[0].strip())
            
            COURSES_DB[video["id"]] = {
                "id": video["id"],
                "title": video["title"],
                "category": video["category"],
                "description": video["description"],
                "duration_minutes": total_minutes,
                "price_per_minute": 5.0, # Default rate
                "estimated_cost": total_minutes * 5.0,
                "teacher": "Dr. Smith", # Default
                "level": "Intermediate",
                "prerequisites": [],
                "syllabus": ["Module 1", "Module 2", "Module 3"],
                "tags": video.get("keywords", []),
                "rating": 4.8,
                "students_enrolled": random.randint(100, 5000)
            }
    logger.info(f"Loaded {len(COURSES_DB)} courses from database")
except Exception as e:
    logger.error(f"Failed to load video_database.json: {e}")
    COURSES_DB = {}

# --- Data Models ---

class ChatRequest(BaseModel):
    message: str
    conversation_history: List[Dict[str, Any]] = []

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

class StartSessionRequest(BaseModel):
    amount: str
    rate_per_minute: float
    session_title: str = "Live Teaching Session"
    user_id: str = "student_1"
    total_duration_seconds: int = 2700

class EndSessionRequest(BaseModel):
    session_id: str

class DeliveryProofRequest(BaseModel):
    intent_id: str
    proof_hash: str
    proof_uri: str
    submitted_by: str

class MilestoneRequest(BaseModel):
    intent_id: str
    milestone_index: int
    description: str
    amount: str

class RatingInputs(BaseModel):
    overall_rating: int
    clarity_rating: int
    pace_rating: int
    usefulness_rating: int
    depth_rating: int

class FeedbackRequest(BaseModel):
    session_id: str
    rating_inputs: RatingInputs
    feedback_note: Optional[str] = None
    teacher_id: str = "murph_ai"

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

def generate_dynamic_course_from_topic(topic: str, background: str = "general") -> Dict[str, Any]:
    """
    Use Groq to generate a realistic course structure for an unknown topic
    """
    if not groq_client:
        return None
        
    system_prompt = f"""You are an educational curriculum designer.
    Create a detailed course structure for the topic: "{topic}".
    Target Audience Background: {background}
    
    Return a valid JSON object with these exact fields:
    - id: (generate a slug string like 'dynamic-topic-name')
    - title: (catchy course title)
    - category: (suitable category name)
    - description: (compelling description, 2 sentences)
    - duration_minutes: (estimated integer, e.g. 45 or 60)
    - price_per_minute: (float, e.g. 5.0)
    - estimated_cost: (float, duration * price)
    - teacher: (invent a believable expert name)
    - tags: (list of 3 strings)
    
    Ensure the response is ONLY valid JSON. No markdown formatting.
    """
    
    try:
        completion = groq_client.chat.completions.create(
            messages=[{"role": "system", "content": system_prompt}],
            model="llama-3.3-70b-versatile",
            temperature=0.7,
        )
        content = completion.choices[0].message.content.strip()
        # Clean potential markdown code blocks
        if content.startswith("```json"):
            content = content.replace("```json", "").replace("```", "")
        elif content.startswith("```"):
            content = content.replace("```", "")
            
        course_data = json.loads(content)
        
        # Ensure ID is unique if possible or just overwrite for demo flow
        course_id = course_data.get("id", f"dyn-{uuid.uuid4().hex[:8]}")
        course_data["id"] = course_id
        
        # Add defaults if missing
        start_defaults = {
             "teacher_avatar": None,
             "level": "Adaptive",
             "prerequisites": [],
             "syllabus": ["Introduction", "Core Concepts", "Advanced Application", "Project"],
             "rating": 5.0,
             "students_enrolled": 1
        }
        course_data.update(start_defaults)
        
        return course_data
    except Exception as e:
        logger.error(f"Error generating dynamic course: {e}")
        return None

@app.post("/chat", response_model=ChatResponse)
@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    user_id = "student_1" # Hardcoded for demo
    
    # Persist User Message
    persistence_manager.append_chat_message(user_id, "user", request.message)

    if not groq_client:
        return {
            "intent": "general_inquiry",
            "field": "General",
            "recommended_modules": [],
            "explanation": "Groq API Key missing. Please check backend configuration."
        }

    # Construct conversation context for standard LLM usage
    messages_for_llm = [
        {"role": "system", "content": """You are 'Murph', a friendly and helpful learning guide.
        YOUR GOAL: Effectively recommend a course by understanding the user's needs.
        
        PROCESS:
        1. If you don't know their BACKGROUND (what they do now/studied), ask about it lightly.
        2. If you don't know their GOAL (what they want to learn), ask.
        3. If you don't know their LEVEL (beginner/intermediate) or specific interest, ask.
        
        Once you have enough info (or if they ask a direct specific question), provide a recommendation.
        
        Tone: Casual, encouraging, concise (max 2 sentences). Lowercase style is fine if it matches persona, but standard is also okay.
        
        IMPORTANT: When you are ready to recommend, your internal thought process should identify the 'Topic' and 'Keywords'.
        """}
    ]
    
    # Add history
    for msg in request.conversation_history:
        # Sanitize role
        role = "user" if msg.get("sender") == "user" else "assistant"
        messages_for_llm.append({"role": role, "content": msg.get("text", "")})
        
    messages_for_llm.append({"role": "user", "content": request.message})
    
    # 1. Analyze Conversation State & Intent
    analysis_prompt = """Analyze the conversation above.
    Return JSON:
    {
        "has_background": boolean,
        "has_goal": boolean,
        "has_level_or_specifics": boolean,
        "intent": "question" | "explore" | "chitchat",
        "topic": "string (main topic if evident, else null)",
        "suggest_videos": boolean (true ONLY if we have enough info OR user asked specifically),
        "reply_text": "string (your conversational response to the user)"
    }
    """
    
    try:
        # We start a separate analysis call to keep logic structured
        analysis_messages = messages_for_llm + [{"role": "system", "content": analysis_prompt}]
        
        completion = groq_client.chat.completions.create(
            messages=analysis_messages,
            model="llama-3.3-70b-versatile",
            temperature=0.5,
        )
        
        analysis_raw = completion.choices[0].message.content.strip()
        
        # Robust JSON extraction
        analysis = {}
        try:
            json_match = re.search(r"\{.*\}", analysis_raw, re.DOTALL)
            if json_match:
                analysis = json.loads(json_match.group(0))
            else:
                logger.warning(f"No JSON found in analysis: {analysis_raw}")
        except json.JSONDecodeError:
             logger.error(f"Failed to parse JSON: {analysis_raw}")
        
        # Extract fields
        intent = analysis.get("intent", "explore")
        reply_text = analysis.get("reply_text", "I'm here to help you learn!")
        topic = analysis.get("topic")
        should_suggest = analysis.get("suggest_videos", False)
        
        # If the LLM says we shouldn't suggest yet (needs more info), strictly follow that
        if not should_suggest and not topic:
             return {
                "intent": intent,
                "field": "General",
                "recommended_modules": [],
                "explanation": reply_text
            }

        # If we are suggesting, ensure we have a topic
        if not topic:
            topic = "General Skills"

        # 2. Match against existing courses
        recommended_modules = []
        
        # Simple keyword matching against COURSES_DB
        for course in COURSES_DB.values():
            score = 0
            course_text = (course['title'] + " " + " ".join(course['tags']) + " " + course['category']).lower()
            if topic.lower() in course_text:
                score += 3
            if score > 0:
                recommended_modules.append((score, course))
        
        recommended_modules.sort(key=lambda x: x[0], reverse=True)
        final_recommendations = [item[1] for item in recommended_modules[:3]]
        
        # 3. Dynamic Course Generation
        if not final_recommendations:
            logger.info(f"Generating dynamic course for topic: {topic}")
            dynamic_course = generate_dynamic_course_from_topic(topic)
            if dynamic_course:
                COURSES_DB[dynamic_course["id"]] = dynamic_course
                final_recommendations.append(dynamic_course)
                # Append a small notify if it wasn't in the reply
                if "custom" not in reply_text.lower():
                     reply_text += " I've created a custom module for you."

        # Map to usage model
        mapped_modules = []
        for course in final_recommendations:
            mapped_modules.append(ModuleRecommendation(
                module_id=course["id"],
                title=course["title"],
                estimated_minutes=course["duration_minutes"],
                estimated_cost=course["price_per_minute"] * course["duration_minutes"]
            ))

        bundle_offer = None
        if len(mapped_modules) > 1:
            total_cost = sum(m.estimated_cost for m in mapped_modules)
            bundle_offer = f"{topic} Bundle - All {len(mapped_modules)} modules for Rs. {int(total_cost * 0.85)} (15% off)"

        # Persist Assistant Response
        persistence_manager.append_chat_message(
            user_id, 
            "murph", 
            reply_text, 
            recommendations=mapped_modules, 
            bundle=bundle_offer
        )

        return {
            "intent": intent,
            "field": topic,
            "recommended_modules": mapped_modules,
            "bundle_offer": bundle_offer,
            "explanation": reply_text
        }

    except Exception as e:
        logger.error(f"Chat processing error: {e}")
        return {
            "intent": "error",
            "field": "General",
            "recommended_modules": [],
            "explanation": f"I'm having a bit of trouble: {str(e)}"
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

    # Persist Financial Transaction
    if amount_charged > 0:
        persistence_manager.add_transaction(
            request.user_id, 
            -amount_charged, 
            "payment", 
            f"Session: {total_module_time} mins"
        )
    
    if amount_refunded > 0:
         persistence_manager.add_transaction(
            request.user_id, 
            amount_refunded, 
            "refund", 
            f"Refund for unused time"
        )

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

@app.get("/api/chat/history/{user_id}")
async def get_chat_history(user_id: str):
    history = persistence_manager.get_chat_history(user_id)
    return {"history": history}

@app.get("/api/wallet/balance")
async def get_wallet_balance(user_id: str = "student_1"):
    # Allow user_id query param, default to student_1
    stats = persistence_manager.get_user_stats(user_id)
    return {
        "accountName": "Student Wallet",
        "availableBalance": f"{stats['balance']:.2f}",
        "totalAdded": f"{stats['total_added']:.2f}",
        "totalSpent": f"{stats['total_spent']:.2f}",
        "currency": "USD"
    }

class DepositRequest(BaseModel):
    user_id: str
    amount: float

@app.post("/api/wallet/deposit")
async def deposit_funds(request: DepositRequest):
    new_balance = persistence_manager.add_transaction(
        request.user_id, 
        request.amount, 
        "add_funds", 
        "Deposit via Finternet"
    )
    return {"success": True, "new_balance": new_balance}

@app.get("/api/wallet/transactions/{user_id}")
async def get_transactions(user_id: str, limit: int = 10):
    txns = persistence_manager.get_transactions(user_id, limit)
    return {"transactions": txns}

@app.get("/api/wallet/balance")
async def get_wallet_balance():
    """
    Get merchant wallet balance via Finternet API
    Endpoint: GET /api/v1/payment-intents/account/balance
    """
    logger.info("📊 [API] GET /api/wallet/balance - Fetching wallet balance")

    result = await finternet_service.get_account_balance()

    if not result["success"]:
        logger.error(f"Failed to get balance: {result.get('error')}")
        # Return empty/zero balance on error for resilience
        return {"accountName": "Simulated", "availableBalance": "0.00", "currency": "USD"}

    return result["data"]

@app.post("/api/session/start")
async def start_finternet_session(request: StartSessionRequest):
    """
    Start a teaching session (Finternet Integrated):
    1. Create Payment Intent (lock funds via Finternet)
    2. Create session in memory
    3. Return session ID and intent ID
    """
    logger.info(f"🎬 [API] POST /api/session/start - Amount: ${request.amount}")

    # Step 1: Create Payment Intent via Finternet API
    intent_result = await finternet_service.create_payment_intent(
        amount=request.amount,
        currency="USD",
        intent_type="DELIVERY_VS_PAYMENT",
        settlement_method="OFF_RAMP_MOCK",
        settlement_destination="teacher_bank_account",
        description=f"Payment for {request.session_title}",
        metadata={
            "sessionTitle": request.session_title,
            "ratePerMinute": request.rate_per_minute
        }
    )

    if not intent_result["success"]:
        logger.error(f"Failed to create payment intent: {intent_result.get('error')}")
        raise HTTPException(status_code=500, detail=intent_result.get("error"))

    intent_data = intent_result["data"]
    # Handle different response structures if necessary
    intent_id = intent_data.get("data", {}).get("id") or intent_data.get("id")

    if not intent_id:
        # Fallback for mocking/stubbing if external API fails
        intent_id = f"intent_mock_{uuid.uuid4().hex}"

    # Step 2: Create session
    session_id = f"session_{uuid.uuid4().hex[:12]}"
    session = session_manager.create_session(
        session_id=session_id,
        intent_id=intent_id,
        locked_amount=float(request.amount),
        rate_per_minute=request.rate_per_minute,
        user_id=request.user_id,
        total_duration_seconds=request.total_duration_seconds
    )

    # IMMEDIATE DEDUCTION: Convert to float
    deduct_amount = float(request.amount)
    persistence_manager.add_transaction(
        request.user_id,
        -deduct_amount,
        "payment",
        f"Unlock Course: {request.session_title}"
    )

    return {
        "success": True,
        "session_id": session_id,
        "intent_id": intent_id,
        "locked_amount": request.amount,
        "session": session,
        "finternet_response": intent_data
    }

@app.post("/api/session/end")
async def end_finternet_session(request: EndSessionRequest):
    """
    End a teaching session (Finternet Integrated)
    """
    logger.info(f"🛑 [API] POST /api/session/end - Session: {request.session_id}")

    session = session_manager.end_session(request.session_id)
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")

    intent_id = session["intent_id"]
    
    # Attempt to submit delivery proof if we have a valid Finternet intent
    if "intent_mock" not in intent_id:
        proof_hash = f"0x{uuid.uuid4().hex}{uuid.uuid4().hex[:32]}"
        proof_uri = f"https://sessions.example.com/proof/{request.session_id}"
        submitted_by = "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0"
        
        await finternet_service.submit_delivery_proof(
            intent_id=intent_id,
            proof_hash=proof_hash,
            proof_uri=proof_uri,
            submitted_by=submitted_by
        )


        
    # Persist Transaction in Ledger
    user_id = session.get("user_id", "student_1")
    # amount_charged is used for calc but already deducted.
    amount_refunded = session["amount_refunded"]
    
    # We ONLY refund now, because full amount was deducted at start.
    if amount_refunded > 0:
        persistence_manager.add_transaction(
            user_id, 
            amount_refunded, 
            "refund", 
            f"Unused Balance Refund"
        )

    return {
        "success": True,
        "session": session,
        "summary": {
            "elapsed_minutes": session["elapsed_minutes"],
            "amount_charged": session["amount_charged"],
            "amount_refunded": session["amount_refunded"],
        }
    }

@app.post("/api/session/feedback")
async def submit_feedback(request: FeedbackRequest):
    """
    Submit session feedback and grade the teacher
    """
    logger.info(f"⭐ [API] POST /api/session/feedback - Session: {request.session_id}")
    
    # Retrieve session details for metadata
    session = session_manager.get_session(request.session_id)
    course_title = session.get("session_title", "Live Session") if session else "Live Session"

    # 1. Compute Grading (Logic in Service via SessionManager)
    grading_result = session_manager.process_feedback(
        request.session_id,
        request.rating_inputs.dict(),
        request.feedback_note
    )
    
    if not grading_result:
        raise HTTPException(status_code=404, detail="Session not found")
        
    # 2. Persist Teacher Rating with Metadata
    teacher_stats = persistence_manager.add_teacher_rating(
        request.teacher_id,
        grading_result,
        request.feedback_note,
        session_id=request.session_id,
        course_title=course_title
    )
    
    return {
        "success": True,
        "grading": grading_result,
        "teacher_updated_stats": teacher_stats
    }

@app.get("/api/ledger/entries")
async def get_ledger_entries(limit: int = 20, offset: int = 0):
    """
    Get transaction ledger entries via Finternet API
    """
    result = await finternet_service.get_ledger_entries(limit=limit, offset=offset)
    if not result["success"]:
        # Return empty list on error
        return []
    return result["data"]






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


@app.get("/courses/{course_id}")
async def get_course(course_id: str):
    """Get course details by ID"""
    course = COURSES_DB.get(course_id)
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    return course

@app.get("/teacher/dashboard")
async def get_teacher_dashboard():
    """
    Get aggregated teacher stats for the dashboard
    """
    teacher_id = "murph_ai" # Mock teacher
    stats = persistence_manager.get_teacher_stats(teacher_id)
    
    avg_score = stats.get("average_score", 0.0)
    
    # Determine band based on score (Mock logic)
    if avg_score >= 0.9:
        band = "Titanium"
    elif avg_score >= 0.8:
        band = "Diamond"
    elif avg_score >= 0.7:
        band = "Gold"
    else:
        band = "Silver"
        
    return {
        "engagement_band": band,
        "credibility_weighted_average_rating": avg_score * 5.0, # Scale 0-1 to 0-5
        "trend_summary": "Your engagement is rising. Students love the clear explanations."
    }

@app.get("/teacher/videos")
async def get_teacher_videos():
    """
    Get list of videos with calculated stats
    """
    teacher_id = "murph_ai"
    # Load from persistence
    # Using private method access for speed, ideally should add method to persistence
    import json
    filepath = os.path.join(persistence_manager.data_dir, "teachers.json")
    if not os.path.exists(filepath):
        # Return default mock if no data yet
        return [{
             "id": "vid_demo_1",
             "title": "Intro to Python",
             "duration_seconds": 2700,
             "views": 0,
             "avg_retention": 0.0,
             "is_published": True
        }]
        
    with open(filepath, "r") as f:
        data = json.load(f)
        
    teacher = data.get(teacher_id, {})
    videos_map = teacher.get("videos", {})
    
    video_list = []
    
    # Always include the demo video if not present
    demo_exists = False
    
    for key, v in videos_map.items():
        video_list.append({
            "id": key,
            "title": v["title"],
            "duration_seconds": 2700, # hardcoded duration for now
            "views": v["views"],
            "avg_retention": v["avg_retention"],
            "is_published": True
        })
        if "python" in v["title"].lower():
            demo_exists = True
            
    if not video_list:
         video_list.append({
             "id": "vid_demo_1",
             "title": "Intro to Python (Demo)",
             "duration_seconds": 2700,
             "views": 0,
             "avg_retention": 0.0,
             "is_published": True
        })
        
    return video_list

@app.get("/teacher/features")
async def get_teacher_features():
    """
    Get unlocked features based on engagement
    """
    # Logic: Unlock features based on score
    teacher_id = "murph_ai"
    stats = persistence_manager.get_teacher_stats(teacher_id)
    score = stats.get("average_score", 0.0)
    
    return {
        "features": [
            {
                "feature_name": "Pro Analytics",
                "is_unlocked": True,
                "message": "Unlocked for all teachers"
            },
            {
                "feature_name": "Instant Payouts",
                "is_unlocked": score > 0.7,
                "message": "Requires >70% Engagement Score"
            },
            {
                "feature_name": "1-on-1 Mentorship",
                "is_unlocked": score > 0.9,
                "message": "Requires >90% Engagement Score"
            }
        ]
    }

@app.get("/teacher/analytics/{video_id}")
async def get_video_analytics(video_id: str):
    """
    Get detailed analytics for a video (Mock data for timeline, real summary)
    """
    # Just returning mock timeline for visualization, 
    # but summary text based on real stats if available could be cool
    
    timeline = [
        {"timestamp": "0:00", "retention": 100, "earnings": 20},
        {"timestamp": "5:00", "retention": 95, "earnings": 45},
        {"timestamp": "10:00", "retention": 88, "earnings": 90},
        {"timestamp": "15:00", "retention": 82, "earnings": 150},
        {"timestamp": "20:00", "retention": 75, "earnings": 210},
        {"timestamp": "25:00", "retention": 78, "earnings": 300},
        {"timestamp": "30:00", "retention": 70, "earnings": 420},
        {"timestamp": "35:00", "retention": 65, "earnings": 510},
        {"timestamp": "40:00", "retention": 60, "earnings": 600},
        {"timestamp": "45:00", "retention": 55, "earnings": 680},
    ]
    
    return {
        "video_id": video_id,
        "timeline": timeline,
        "summary_text": "Strong start with 95% retention in first 5 mins. Drop-off at 15min mark suggests pacing issue."
    }

@app.get("/teacher/earnings")
async def get_teacher_earnings():
    """
    Get earnings data for the earnings tab - Teacher gets 70% of course fee
    """
    teacher_id = "murph_ai"
    
    # Load teacher data directly to get reviews
    import json
    filepath = os.path.join(persistence_manager.data_dir, "teachers.json")
    teacher_data = {}
    if os.path.exists(filepath):
        with open(filepath, "r") as f:
            all_data = json.load(f)
            teacher_data = all_data.get(teacher_id, {})
    
    reviews = teacher_data.get("reviews", [])
    
    # Calculate earnings from reviews (70% of amount charged)
    TEACHER_CUT = 0.70
    
    history = []
    total_earnings = 0.0
    today_earnings = 0.0
    today_str = datetime.datetime.now().strftime("%Y-%m-%d")
    
    for review in reviews:
        score_data = review.get("score_data", {})
        # amount_charged comes from session, estimate from retention * base rate
        # For demo, assume each session = Rs. 100 base, teacher gets 70%
        base_amount = 100.0  # Mock base amount per session
        teacher_share = round(base_amount * TEACHER_CUT, 2)
        total_earnings += teacher_share
        
        timestamp = review.get("timestamp", "")
        course_name = review.get("course_title", "Unknown Course")
        
        # Check if today
        if timestamp.startswith(today_str):
            today_earnings += teacher_share
        
        history.append({
            "course_name": course_name,
            "time": timestamp[:16].replace("T", " ") if timestamp else "N/A",  # "YYYY-MM-DD HH:MM"
            "student_paid": base_amount,
            "teacher_earned": teacher_share,
            "retention": round(score_data.get("retention_ratio", 0) * 100, 1)
        })
    
    return {
        "today": today_earnings,
        "thisWeek": total_earnings,  # All earnings for demo
        "pending": round(total_earnings * 0.3 / 0.7, 2),  # What would have been earned at 100% retention
        "history": history
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

