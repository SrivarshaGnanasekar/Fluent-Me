🗣️ FluentMe – AI-Powered Speech Therapy & Language Learning 🎤✨

FluentMe is an AI-driven speech therapy and pronunciation improvement platform that analyzes speech, detects pronunciation errors, and provides corrective feedback in real-time.
It’s designed to make speech learning fun, engaging, and accessible through gamified practice, progress tracking, and multi-language support.

🚀 Features

✅ Real-time Speech Practice

Record or upload audio and get instant accuracy + pronunciation feedback.

🧠 AI Speech Recognition (Whisper)

Converts speech to text using OpenAI Whisper, enabling precise WER (Word Error Rate) analysis.

🔊 Pronunciation Scoring (Wav2Vec2)

Uses Wav2Vec2 embeddings + cosine similarity to measure pronunciation quality.

🗣️ Text-to-Speech Feedback

Provides correct speech playback using gTTS, helping users hear ideal pronunciation.

🕹️ Gamified Learning System

Levels, daily puzzles, and challenges to make speech therapy fun and rewarding.

🏆 Leaderboard & Reports

Tracks user progress, accuracy, and scores across multiple sessions.

🌍 Multi-language Support

Supports English, Hindi, French, and more via Whisper’s multilingual capabilities.

🧩 Tech Stack
Layer	Technology	Description
Frontend	React.js	Modern, responsive UI for user interaction
Backend	Flask (Python)	RESTful API for AI processing and database management
Database	MySQL	Stores user data, scores, and progress
Speech-to-Text	OpenAI Whisper	Transcribes user audio accurately
Pronunciation Model	Hugging Face Wav2Vec2	Embedding-based similarity scoring
Feedback Metric	jiwer	Calculates Word Error Rate (WER)
Text-to-Speech	gTTS	Generates correct speech playback
Authentication	Flask-JWT or Flask-Login	Handles user login and sessions
⚙️ Setup Instructions
1️⃣ Clone the Repository
git clone https://github.com/yourusername/fluentme.git
cd fluentme

2️⃣ Set Up Backend (Flask API)
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
# or source venv/bin/activate for Linux/Mac

pip install -r requirements.txt


Create a .env file for configuration:

MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=yourpassword
MYSQL_DB=fluentme
SECRET_KEY=supersecretkey


Run backend:

flask run


API will start at http://127.0.0.1:5000/

3️⃣ Set Up Frontend (React)
cd frontend
npm install
npm start


Frontend will start at http://localhost:3000/

It will automatically connect to Flask API.

4️⃣ Initialize MySQL Database

Run this SQL in your MySQL terminal:

CREATE DATABASE fluentme;
USE fluentme;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE,
  password_hash VARCHAR(255),
  full_name VARCHAR(100),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  score FLOAT DEFAULT 0
);

CREATE TABLE progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  date DATE,
  activity VARCHAR(100),
  accuracy FLOAT,
  pronunciation FLOAT,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

🧠 AI Model Details
Model	Purpose	Source
Whisper (tiny/base)	Speech-to-Text Transcription	OpenAI Whisper

Wav2Vec2 (facebook/wav2vec2-base-960h)	Pronunciation Embeddings	HuggingFace Model

gTTS	Correct Speech Feedback	Google Text-to-Speech
📊 Future Enhancements

🧩 Add multilingual pronunciation scoring.

🧑‍⚕️ Integrate professional therapy modules.

📱 Launch mobile app version (React Native).

🤝 Enable peer competition and speech challenges.

🧾 Generate PDF reports with progress analytics.

💡 Why This Matters

Speech therapy can be costly and inaccessible.
FluentMe bridges that gap by using AI + gamification to make therapy and language learning available to everyone.
