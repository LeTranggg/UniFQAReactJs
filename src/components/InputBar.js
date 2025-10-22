import React from "react";

function InputBar({ onSendMessage, input, setInput }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input);
      // Clear the input state managed by the parent
      setInput("");
    }
  };

  return (
    <form onSubmit={handleSubmit} id="input-bar">
      <div className="bar">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button type="submit">Send</button>
      </div>
    </form>
  );
}

export default InputBar;
