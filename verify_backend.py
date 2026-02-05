import requests
import json

BASE_URL = "http://127.0.0.1:8000"

def test_chat():
    print("Testing /chat...")
    payload = {"message": "I want to learn AI/ML"}
    try:
        res = requests.post(f"{BASE_URL}/chat", json=payload)
        res.raise_for_status()
        data = res.json()
        print("Success:", json.dumps(data, indent=2))
    except Exception as e:
        print("Failed:", e)

def test_session_flow():
    print("\nTesting Session Flow...")
    # Start
    start_payload = {"user_id": "test_user", "module_id": "mod_123"}
    session_id = None
    try:
        res = requests.post(f"{BASE_URL}/session/start", json=start_payload)
        res.raise_for_status()
        data = res.json()
        session_id = data["session_id"]
        print("Session Started:", session_id)
    except Exception as e:
        print("Start Failed:", e)
        return

    # End
    if session_id:
        end_payload = {"session_id": session_id}
        try:
            res = requests.post(f"{BASE_URL}/session/end", json=end_payload)
            res.raise_for_status()
            data = res.json()
            print("Session Ended Results:", json.dumps(data, indent=2))
        except Exception as e:
            print("End Failed:", e)

def test_dashboard():
    print("\nTesting Teacher Dashboard...")
    try:
        res = requests.get(f"{BASE_URL}/teacher/dashboard")
        res.raise_for_status()
        data = res.json()
        print("Dashboard Data:", json.dumps(data, indent=2))
    except Exception as e:
        print("Dashboard Failed:", e)

if __name__ == "__main__":
    test_chat()
    test_session_flow()
    test_dashboard()
