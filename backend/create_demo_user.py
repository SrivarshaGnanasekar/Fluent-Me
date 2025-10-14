import sqlite3
from werkzeug.security import generate_password_hash
from datetime import datetime

conn = sqlite3.connect("app.db")
c = conn.cursor()

# Create table if it doesn’t exist
c.execute('''
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    full_name TEXT,
    created_at TEXT NOT NULL
)
''')

# Insert demo user
pwd_hash = generate_password_hash("demo123")
c.execute('INSERT OR IGNORE INTO users (username, password_hash, full_name, created_at) VALUES (?,?,?,?)',
          ('demo', pwd_hash, 'Demo User', datetime.now().isoformat()))

conn.commit()
conn.close()

print("Demo user inserted (SQLite).")
