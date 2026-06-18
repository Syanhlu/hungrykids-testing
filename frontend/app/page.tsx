"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [reply, setReply] = useState("");

  async function sendMessage() {
    const res = await fetch("http://localhost:8000/api/echo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: input }),
    });
    const data = await res.json();
    setReply(data.reply);
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">Frontend ↔ Backend Test</h1>
      <input
        className="border rounded px-3 py-2"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type something"
      />
      <button className="bg-black text-white rounded px-4 py-2" onClick={sendMessage}>
        Send
      </button>
      {reply && <p className="text-lg">{reply}</p>}
    </main>
  );
}``