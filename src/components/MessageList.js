function MessageList({ messages }) {
  return (
    <div id="message-list">
      {messages.length === 0 ? (
        <p className="text">No messages yet.</p>
      ) : (
        messages.map((message, index) => (
          <div key={index} className="message">
            {message}
          </div>
        ))
      )}
    </div>
  );
}

export default MessageList;
