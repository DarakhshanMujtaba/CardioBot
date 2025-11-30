import os
from flask import Flask, render_template, request, jsonify
from openai import OpenAI

# =================== APP SETUP ===================

app = Flask(__name__)

# Read API key from environment variable
api_key = os.getenv("GROQ_API_KEY")

if not api_key:
    raise ValueError("Please set GROQ_API_KEY environment variable!")

# Initialize Groq client using OpenAI-compatible SDK
client = OpenAI(
    api_key=api_key,
    base_url="https://api.groq.com/openai/v1"
)

# =================== ROUTES ===================

@app.route("/")
def index():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    messages = data.get("messages")

    # Safety check
    if not messages:
        return jsonify({"reply": "No input received. Please ask something."})

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",   # ✅ UPDATED SUPPORTED MODEL
            messages=messages,
            temperature=0.6,
            max_tokens=1000
        )

        bot_reply = response.choices[0].message.content
        return jsonify({"reply": bot_reply})

    except Exception as e:
        return jsonify({"reply": f"API Error: {str(e)}"})


# =================== RUN APP ===================

if __name__ == "__main__":
    app.run(debug=True)
