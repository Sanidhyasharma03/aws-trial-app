"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/messages")
      .then(res => res.json())
      .then(data => setMessages(data.messages));
  }, []);

  const handleSubmit = async () => {
    await fetch("http://localhost:8000/messages", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({text: input}),
    });
    setInput("");
    const res = await fetch("http://localhost:8000/messages");
    const data = await res.json();
    setMessages(data.messages);
  };

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">AWS Trial App</h1>
      <input 
        value={input}
        onChange={e => setInput(e.target.value)}
        className="border p-2 m-2"
        placeholder="Type a message"
      />
      <button onClick={handleSubmit} className="bg-blue-500 text-white px-4 py-2 rounded">
        Save
      </button>
      <ul className="mt-4">
        {messages.map((m, i) => <li key={i} className="p-1 border-b">{m}</li>)}
      </ul>
    </main>
  );
}
