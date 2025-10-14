
tts.write_to_fp(open(tmp.name, 'wb'))
# return streaming response
def iterfile():
with open(tmp.name, 'rb') as f:
yield from f
return StreamingResponse(iterfile(), media_type="audio/mpeg")
finally:
try:
os.unlink(tmp.name)
except Exception:
pass




@app.get('/leaderboard')
async def leaderboard(limit: int = 10):
c = conn.cursor()
c.execute('SELECT users.username, AVG(attempts.accuracy) as avg_acc FROM attempts JOIN users ON attempts.user_id = users.id GROUP BY users.id ORDER BY avg_acc DESC LIMIT ?', (limit,))
rows = c.fetchall()
return {"rows": [{"username": r[0], "avg_acc": r[1]} for r in rows]}




@app.get('/progress')
async def get_progress(user_id: int):
c = conn.cursor()
c.execute('SELECT level, task, passed, accuracy, completed_at FROM progress WHERE user_id=? ORDER BY completed_at DESC', (user_id,))
rows = c.fetchall()
return {"progress": [{"level": r[0], "task": r[1], "passed": bool(r[2]), "accuracy": r[3], "completed_at": r[4]} for r in rows]}




@app.get('/puzzle')
async def get_puzzle(user_id: int):
today_str = date.today().isoformat()
c = conn.cursor()
c.execute('SELECT id, puzzle, assigned_date, solved FROM puzzles WHERE user_id=? ORDER BY id DESC LIMIT 1', (user_id,))
row = c.fetchone()
if row and row[2] == today_str:
return {"puzzle": row[1], "solved": bool(row[3])}
WORD_PUZZLES = ["banana", "elephant", "giraffe", "computer", "python", "streamlit", "butterfly", "sunflower", "window", "mountain"]
puzzle = random.choice(WORD_PUZZLES)
c.execute('INSERT INTO puzzles (user_id, puzzle, assigned_date, solved) VALUES (?,?,?,?)', (user_id, puzzle, today_str, 0))
conn.commit()
return {"puzzle": puzzle, "solved": False}




@app.post('/puzzle/solve')
async def mark_puzzle_solved(user_id: int):
today_str = date.today().isoformat()
c = conn.cursor()
c.execute('UPDATE puzzles SET solved=1 WHERE user_id=? AND assigned_date=?', (user_id, today_str))
conn.commit()
return {"ok": True}




@app.post('/attempts/save')
async def save_attempt(user_id: int = Form(...), reference: str = Form(""), transcript: str = Form(""), accuracy: float = Form(0.0), language: str = Form("en")):
c = conn.cursor()
c.execute('INSERT INTO attempts (user_id, reference_text, transcript, accuracy, language, created_at) VALUES (?,?,?,?,?,?)',
(user_id, reference, transcript, accuracy, language, datetime.utcnow().isoformat()))
conn.commit()
return {"ok": True}