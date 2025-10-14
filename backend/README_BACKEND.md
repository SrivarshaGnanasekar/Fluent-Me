
1. Create a Python virtual environment:
python -m venv .venv
source .venv/bin/activate # on Windows: .venv\Scripts\activate


2. Install dependencies:
pip install -r requirements.txt


3. Set environment variables (optionally):
export WHISPER_MODEL="tiny.en"
export JWT_SECRET="change_this"
export PASS_THRESHOLD=0.8


4. Run the server:
uvicorn main:app --reload --host 0.0.0.0 --port 8000


5. The /docs (Swagger UI) will be available at http://localhost:8000/docs


Notes:
- Whisper model may require torch and GPU drivers for fast inference.
- If you face issues installing whisper, run with CPU-only or use a simpler STT service.
