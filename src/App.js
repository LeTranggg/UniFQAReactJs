import { useState } from "react";
import "./App.css";
import ChatHeader from "./components/ChatHeader";
import InputBar from "./components/InputBar";
import MessageList from "./components/MessageList";

function App() {
  const [messages, setMessages] = useState([]);

  const handleSendMessage = (message) => {
    setMessages([...messages, message]);
  };

  return (
    <div id="box-chat">
      <ChatHeader />
      <MessageList messages={messages} />
      <InputBar onSendMessage={handleSendMessage} />
    </div>
  );
}

export default App;
