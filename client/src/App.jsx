// client/src/App.jsx (diagnostic version)
import React, { useEffect, useState } from "react";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";

const SERVER_URL = import.meta.env.VITE_SERVER_URL || "http://localhost:4000";

export default function App() {
  // Start with a visible assistant welcome message so the UI isn't empty
  const [messages, setMessages] = useState(() => {
    try {
      const raw = localStorage.getItem("chat_history_v1");
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn("Failed to parse chat history:", e);
    }
    return [
      { role: "assistant", content: "Hello! I am ready — type a message to start." }
    ];
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem("chat_history_v1", JSON.stringify(messages));
    } catch (e) {
      console.warn("Failed to save chat history:", e);
    }
  }, [messages]);

  async function sendMessage(text) {
    if (!text) return;
    setError(null);
    const userMsg = { role: "user", content: text };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch(`${SERVER_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg] })
      });

      if (!res.ok) {
        const body = await res.text();
        throw new Error(`Server responded ${res.status}: ${body}`);
      }

      const data = await res.json();
      const assistantMsg = { role: "assistant", content: data.reply || "No reply" };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error("sendMessage error:", err);
      setError(String(err));
      setMessages(prev => [...prev, { role: "assistant", content: "Error: failed to get a response." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app" style={{ maxWidth: 900, margin: "20px auto", padding: 16 }}>
      <h1 className="title">AI Chatbot</h1>
      <div style={{ marginBottom: 8, color: "#9fb4c8" }}>
        <strong>Server:</strong> {SERVER_URL} · <strong>Messages:</strong> {messages.length}
      </div>

      <ChatWindow messages={messages.filter(m => m.role !== "system")} loading={loading} />
      <ChatInput onSend={sendMessage} disabled={loading} />

      {error && (
        <div style={{ marginTop: 12, color: "#ff8080", background: "rgba(255,0,0,0.04)", padding: 8, borderRadius: 6 }}>
          <strong>Error:</strong> {error}
        </div>
      )}
    </div>
  );
}
