import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  IconButton,
  Paper,
  TextField,
  Typography,
  Fade,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import ChatIcon from "@mui/icons-material/Chat";
import { triggerChatBot } from "../../api/index";
const ChatBot = () => {
  const [chatMessages, setChatMessages] = useState([]);
  const [chatHistoryVisible, setChatHistoryVisible] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendRequest = async () => {
    if (!prompt.trim()) {
      setChatMessages([
        ...chatMessages,
        { role: "error", content: "Please enter your query!" },
      ]);
      setChatHistoryVisible(true);
      return;
    }

    // Show the chat history container and move to bottom on the *first* valid prompt
    if (!chatHistoryVisible) {
      setChatHistoryVisible(true);
    }

    // Add user message to chatMessages array
    setChatMessages([
      ...chatMessages,
      { role: "user", content: prompt },
      { role: "bot", content: "Hang tight! Getting response…", loading: true },
    ]);

    setLoading(true);
    try {
      const payload = {
        prompt,
        history: chatMessages.slice(0, -1), // Exclude the current user prompt
      };
      const token = sessionStorage.getItem("accessToken");
      console.log("Payload:", payload);
      const res = await triggerChatBot(token, payload);
      //   const res = await fetch("/api/devops", {
      //     method: "POST",
      //     headers: { "Content-Type": "application/json" },
      //     body: JSON.stringify(payload),
      //   });

      const result = await res.json();

      // Remove loading indicator
      setChatMessages((prevMessages) => {
        const updatedMessages = prevMessages.filter((msg) => !msg.loading);
        if (result.success) {
          let text = result.data.response || "";
          text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
          updatedMessages.push({ role: "bot", content: text });
        } else {
          updatedMessages.push({
            role: "error",
            content: `Error: ${result.error || "Unknown error."}`,
          });
        }
        return updatedMessages;
      });
    } catch (err) {
      setChatMessages((prevMessages) => [
        ...prevMessages,
        { role: "error", content: `An error occurred: ${err.message}` },
      ]);
    } finally {
      setLoading(false);
      setPrompt("");
    }
  };

  const handleClearChat = () => {
    if (window.confirm("Are you sure you want to clear the chat history?")) {
      setChatMessages([]);
      setChatHistoryVisible(false);
    }
  };

  return (
    <div className="container">
      <div className="header-container">
        <img
          src="/images/logo_intelliswift.png"
          alt="Company Logo"
          className="top-logo"
        />
        <div className="chatbot-header">
          <img src="/images/logo.png" alt="Chatbot Logo" className="logo" />
          <h1 className="glow company-name">Chatbot</h1>
        </div>
      </div>

      <div
        id="chat-history"
        style={{ display: chatHistoryVisible ? "block" : "none" }}
      >
        {chatMessages.map((message, index) => (
          <div
            key={index}
            className={`chat-bubble ${message.role} ${
              message.loading ? "loading" : ""
            }`}
          >
            {message.role === "user" ? (
              <strong>You:</strong>
            ) : (
              <strong>Bot:</strong>
            )}
            {message.content}
          </div>
        ))}
      </div>

      <div className="input-area" id="input-area">
        <div className="send-box">
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask me any DevOps-related question or request code configurations (e.g., Terraform, Kubernetes YAML, Bash scripts)."
          ></textarea>
          <button
            id="send-btn"
            onClick={handleSendRequest}
            aria-label="Send message"
            disabled={loading}
          >
            <svg
              viewBox="0 0 16 16"
              width="22"
              height="22"
              fill="#5e72e4"
              xmlns="http://www.w3.org/2000/svg"
            >
              <polygon points="3,14 13,8 3,2" />
            </svg>
          </button>
        </div>
        <div className="clear-btn-row">
          <button
            id="clear-btn"
            className="clear-btn"
            onClick={handleClearChat}
          >
            Clear Chat
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
