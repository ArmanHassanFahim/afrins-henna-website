import time
from google import genai
from google.genai.errors import ServerError

client = genai.Client(api_key="AQ.Ab8RN6I4TFARHMRy8fCzZ9qqzZv4E_EhXtKp9jg72wsbmiwbsg")
chat = client.chats.create(model="gemini-3.6-flash")

print("--- AI Engine with File Reader & Auto-Retry Initialized ---")
print("Tip: Type 'read filename.txt' to have Gemini analyze a local text file.\n")

def send_with_retry(chat_session, message, max_retries=3):
    """Sends a message to the API with automatic retries if the server is busy."""
    delay = 2
    for attempt in range(1, max_retries + 1):
        try:
            return chat_session.send_message(message)
        except ServerError as e:
            if attempt == max_retries:
                print(f"\nGemini: Server error persisted after {max_retries} attempts.")
                raise e
            print(f"\n[Server busy (503). Retrying in {delay} seconds... (Attempt {attempt}/{max_retries})]")
            time.sleep(delay)
            delay *= 2  # Exponential backoff (waits longer each time)

while True:
    user_input = input("\nYou: ")
    
    if user_input.lower() == "exit":
        print("Shutting down AI engine. Goodbye!")
        break

    if user_input.lower().startswith("read "):
        file_name = user_input[5:].strip()
        try:
            with open(file_name, "r", encoding="utf-8") as file:
                file_content = file.read()
            
            prompt = f"---BEGIN FILE DATA---\n{file_content}\n---END FILE DATA---\n\nSummarize and analyze the file content provided above."
            
            # Use our custom retry function instead of a raw send_message
            response = send_with_retry(chat, prompt)
            print(f"Gemini: {response.text}")
            
        except FileNotFoundError:
            print(f"Gemini: Error - Could not find the file '{file_name}' in your project folder.")
    else:
        response = send_with_retry(chat, user_input)
        print(f"Gemini: {response.text}")