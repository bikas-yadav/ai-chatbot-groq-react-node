// client/src/components/ChatWindow.jsx
import React, { useEffect, useRef } from "react";
import Message from "./Message.jsx";

export default function ChatWindow({ messages, loading }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.scrollTo({
      top: containerRef.current.scrollHeight,
      behavior: "smooth"
    });
  }, [messages, loading]);

  return (
    <div
      className="chat-window"
      ref={containerRef}
      style={{
        height: "62vh",
        background: "var(--card)",
        borderRadius: 12,
        padding: 16,
        overflow: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        boxShadow: "0 6px 18px rgba(0,0,0,0.6)"
      }}
    >
      {messages.length === 0 && (
        <div style={{ color: "var(--muted)", textAlign: "center", padding: 12 }}>
          No messages yet — say hello 👋
        </div>
      )}

      {messages.map((m, idx) => (
        <Message key={idx} role={m.role} content={m.content} />
      ))}

      {loading && <Message role="assistant" content="●●●" isTyping />}
    </div>
  );
}
