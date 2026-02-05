import asyncio
import os
import logging
from dotenv import load_dotenv
from finternet_service import FinternetService

# Configure logging to show up in terminal output
logging.basicConfig(
    level=logging.INFO,
    format='%(levelname)s: %(message)s'
)
logger = logging.getLogger(__name__)

async def main():
    load_dotenv()
    
    api_key = os.getenv("FINTERNET_API_KEY")
    base_url = os.getenv("FINTERNET_BASE_URL")
    
    print(f"--- Testing Finternet Connection ---")
    print(f"URL: {base_url}")
    print(f"API Key: {api_key[:4]}...{api_key[-4:] if api_key else 'None'}")
    print(f"------------------------------------\n")

    if not api_key:
        print("❌ Error: FINTERNET_API_KEY not found in environment.")
        return

    service = FinternetService(api_key, base_url)
    
    print(">>> Attempting to fetch Account Balance...")
    result = await service.get_account_balance()
    
    print("\n--- API Response ---")
    if result["success"]:
        print("✅ SUCCESS")
        print(f"Data: {result['data']}")
    else:
        print("❌ FAILED")
        print(f"Error: {result.get('error')}")

if __name__ == "__main__":
    asyncio.run(main())
