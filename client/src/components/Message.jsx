// client/src/components/Message.jsx
import React, { useEffect, useState } from "react";

export default function Message({ role, content, isTyping = false }) {
  const isUser = role === "user";
  const [display, setDisplay] = useState(isTyping ? "" : content);

  useEffect(() => {
    if (isTyping) {
      // keep empty; the ChatWindow shows dots via content "●●●"
      return;
    }
    let i = 0;
    setDisplay("");
    const interval = setInterval(() => {
      i++;
      setDisplay(content.slice(0, i));
      if (i >= content.length) clearInterval(interval);
    }, 12);
    return () => clearInterval(interval);
  }, [content, isTyping]);

  return (
    <div className={`message ${isUser ? "user" : "assistant"}`} style={{ display: "flex", justifyContent: isUser ? "flex-end" : "flex-start" }}>
      <div
        className="bubble"
        style={{
          maxWidth: "78%",
          padding: "12px 14px",
          borderRadius: 12,
          lineHeight: 1.45,
          background: isUser ? "linear-gradient(90deg,#0ea5e9,#06b6d4)" : "rgba(255,255,255,0.04)",
          color: isUser ? "#04202a" : "var(--text)",
          border: isUser ? "none" : "1px solid rgba(255,255,255,0.03)"
        }}
      >
        <div className="content">{isTyping ? <TypingDots /> : display}</div>
      </div>
    </div>
  );
}

function TypingDots() {
  return (
    <div className="typing-dots" aria-hidden="true" style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
      <span style={dotStyle(0)}></span>
      <span style={dotStyle(0.15)}></span>
      <span style={dotStyle(0.3)}></span>
    </div>
  );
}

function dotStyle(delay = 0) {
  return {
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: "var(--muted)",
    opacity: 0.9,
    transform: "translateY(0)",
    animation: `typing 1s ${delay}s infinite`
  };
}
