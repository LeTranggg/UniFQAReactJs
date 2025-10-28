import React, { useState } from "react";
import { faqService } from "../services/faqService";
import ChatPresenter from "./ChatPresenter";

function ChatContainer() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const filteredFaqs = faqService.searchFAQs(input);

  const handleSendMessage = (message) => {
    setMessages((prev) => [...prev, message]);
  };

  return (
    <ChatPresenter
      messages={messages}
      input={input}
      setInput={setInput}
      onSendMessage={handleSendMessage}
      filteredFaqs={filteredFaqs}
    />
  );
}

export default ChatContainer;
