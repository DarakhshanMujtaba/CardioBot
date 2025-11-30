# CardioBot

A modern, ChatGPT-style AI assistant specialized in heart diseases and cardiology. Built with Flask and powered by Groq's Llama model.

## Features

- 🤖 **AI-Powered Conversations**: Get accurate information about heart health and cardiovascular diseases
- 💬 **ChatGPT-Style Interface**: Modern dark theme UI with smooth animations
- 📚 **Chat History**: Save and manage multiple conversation threads
- 🎨 **Professional Design**: Clean, modern interface with excellent UX
- 📱 **Responsive**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Backend**: Flask (Python)
- **AI Model**: Groq (Llama-3.3-70b-versatile)
- **Frontend**: HTML, CSS, JavaScript
- **Storage**: LocalStorage for chat history

## Setup

### Prerequisites

- Python 3.9 or higher
- Groq API key

### Installation

1. Clone the repository:
```bash
git clone https://github.com/MuhammadHannan246/CardioBot.git
cd CardioBot
```

2. Create a virtual environment:
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install flask openai
```

4. Set your Groq API key:
```bash
export GROQ_API_KEY="your-api-key-here"
```

5. Run the application:
```bash
python app.py
```

6. Open your browser and navigate to `http://127.0.0.1:5000`

## Project Structure

```
CardioBot/
├── app.py                 # Flask backend application
├── templates/
│   └── index.html        # Main HTML template
├── static/
│   ├── css/
│   │   └── style.css     # Styling
│   └── js/
│       └── script.js     # Frontend logic
└── README.md
```

## Usage

1. Start a new chat by clicking the "New Chat" button
2. Ask questions about heart health, symptoms, or cardiovascular diseases
3. View your chat history in the sidebar
4. Switch between different conversations
5. Delete chats you no longer need

## Important Disclaimer

⚠️ **This AI assistant is NOT a substitute for professional medical advice. Always consult a qualified healthcare professional for medical concerns.**

## License

This project is open source and available for personal and educational use.

## Contributing

Contributions, issues, and feature requests are welcome!

## Author

Muhammad Hannan

