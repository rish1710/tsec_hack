import requests
import json
import time

BASE_URL = "http://127.0.0.1:8000/chat"

def chat_turn(message, history):
    payload = {"message": message, "conversation_history": history}
    
    print(f"\nUser: {message}")
    try:
        response = requests.post(BASE_URL, json=payload)
        if response.status_code == 200:
            data = response.json()
            print(f"Murph: {data['explanation']}")
            
            if data['recommended_modules']:
                print(f"   [RECOMMENDATION]: {len(data['recommended_modules'])} modules suggested.")
            else:
                print("   [Thinking]: Needs more info...")
                
            # Add to history
            history.append({"sender": "user", "text": message})
            history.append({"sender": "murph", "text": data['explanation']})
            return history
        else:
            print(f"Error: {response.status_code} - {response.text}")
            return history
    except Exception as e:
        print(f"Connection Error: {e}")
        return history

if __name__ == "__main__":
    history = []
    
    print("--- Starting Conversation Assessment Test ---")
    
    # turn 1: General intent
    history = chat_turn("I want to learn something new.", history)
    
    # turn 2: Specific interest
    history = chat_turn("I think I like design.", history)
    
    # turn 3: Level/Goal
    history = chat_turn("I am a total beginner.", history)
