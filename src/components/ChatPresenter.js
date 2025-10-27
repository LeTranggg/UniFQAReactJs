import React from "react";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import InputBar from "./InputBar";
import FAQList from "./FAQList";

function ChatPresenter({ messages, input, setInput, onSendMessage, filteredFaqs }) {
  return (
    <div id="all">
      <div className="box-chat">
        <ChatHeader />
        <MessageList messages={messages} />
        <InputBar
          onSendMessage={onSendMessage}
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

export default ChatPresenter;
