// client/src/components/ChatInput.jsx
import React, { useState } from "react";

export default function ChatInput({ onSend, disabled }) {
  const [text, setText] = useState("");

  function submit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText("");
  }

  return (
    <form className="chat-input" onSubmit={submit} style={{ display: "flex", gap: 8, marginTop: 12 }}>
      <input
        type="text"
        placeholder="Type your message..."
        value={text}
        onChange={e => setText(e.target.value)}
        disabled={disabled}
        style={{
          flex: 1,
          padding: 10,
          borderRadius: 8,
          border: "1px solid rgba(255,255,255,0.06)",
          background: "transparent",
          color: "var(--text)"
        }}
      />
      <button
        type="submit"
        disabled={disabled || !text.trim()}
        style={{ padding: "10px 14px", borderRadius: 8, border: 0, background: "var(--accent)", color: "#012", cursor: "pointer" }}
      >
        Send
      </button>
    </form>
  );
}
