import React, { useState } from "react";
import faqsData from "../assets/faqs.json";
import useFAQFilter from "../hooks/useFAQFilter";
import ChatPresenter from "./ChatPresenter";

function ChatContainer() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // logic: lọc FAQ theo input
  const filteredFaqs = useFAQFilter(faqsData, input);

  // logic: xử lý gửi tin nhắn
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
