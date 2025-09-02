from fastapi import FastAPI
from pydantic import BaseModel
import psycopg2
import os

app = FastAPI()

# Database connection
def get_connection():
    return psycopg2.connect(
        dbname=os.getenv("POSTGRES_DB", "trialdb"),
        user=os.getenv("POSTGRES_USER", "trialuser"),
        password=os.getenv("POSTGRES_PASSWORD", "trialpass"),
        host="db"
    )

class Message(BaseModel):
    text: str

@app.get("/")
def root():
    return {"message": "Hello from FastAPI backend!"}

@app.post("/messages")
def add_message(msg: Message):
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("INSERT INTO messages (text) VALUES (%s)", (msg.text,))
    conn.commit()
    cur.close()
    conn.close()
    return {"status": "saved", "text": msg.text}

@app.get("/messages")
def get_messages():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("SELECT text FROM messages")
    rows = cur.fetchall()
    cur.close()
    conn.close()
    return {"messages": [r[0] for r in rows]}
