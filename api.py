from google import genai

# Initialize your client with your API key
client = genai.Client(api_key="AQ.Ab8RN6I4TFARHMRy8fCzZ9qqzZv4E_EhXtKp9jg72wsbmiwbsg")

# Create a continuous chat session using the flash model
chat = client.chats.create(model="gemini-3.6-flash")

print("--- AI Engine Initialized (Type 'exit' to quit) ---")

while True:
    # Get what you type in the terminal
    user_input = input("\nYou: ")
    
    # Allow a way to quit the chat safely
    if user_input.lower() == "exit":
        print("Shutting down AI engine. Goodbye!")
        break

    # Send your message to Gemini and get the response
    response = chat.send_message(user_input)
    print(f"Gemini: {response.text}")