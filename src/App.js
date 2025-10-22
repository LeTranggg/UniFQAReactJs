import { useState } from "react";
import "./App.css";
import faqsData from "./assets/faqs.json";
import ChatHeader from "./components/ChatHeader";
import FAQList from "./components/FAQList";
import InputBar from "./components/InputBar";
import MessageList from "./components/MessageList";
import useFAQFilter from "./hooks/useFAQFilter";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const filteredFaqs = useFAQFilter(faqsData, input);

  const handleSendMessage = (message) => {
    setMessages([...messages, message]);
  };

  return (
    <div id="all">
      <div className="box-chat">
        <ChatHeader />
        <MessageList messages={messages} />
        <InputBar
          onSendMessage={handleSendMessage}
          input={input}
          setInput={setInput}
        />
      </div>
      <div className="top-faqs">
        <FAQList faqs={filteredFaqs} />
      </div>
    </div>
  );
}

export default App;
