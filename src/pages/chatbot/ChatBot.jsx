// src/components/ChatBot.jsx
import React, { useState, useRef, useEffect } from "react";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import {
  Box,
  IconButton,
  Paper,
  TextField,
  Typography,
  Fade,
} from "@mui/material";
import { intelliIcon } from "../../utils/constant";
import SendIcon from "@mui/icons-material/Send";
import ChatIcon from "@mui/icons-material/Chat";
import MicIcon from "@mui/icons-material/Mic"; // Mic icon
import ReactMarkdown from "react-markdown";
import "./ChatBot.css";
import { triggerChatBot } from "../../api/index";

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Speech recognition hook
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  useEffect(() => {
    if (open && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  useEffect(() => {
    if (transcript && transcript.trim() !== "") {
      setInput(transcript);
    }
  }, [transcript]);

  const handleSend = async (textToSend) => {
    const finalText = textToSend ?? input;
    if (!finalText.trim()) return;
    setMessages((msgs) => [...msgs, { from: "user", text: finalText }]);
    setInput("");
    resetTranscript();
    setIsLoading(true);

    try {
      const token = sessionStorage.getItem("accessToken");
      const payload = { prompt: finalText, history: messages.slice(0, -1) };
      const botReply = await triggerChatBot(token, payload);
      setMessages((msgs) => [
        ...msgs,
        {
          from: "bot",
          text:
            botReply.data.data.response || "Sorry, I couldn't understand that.",
        },
      ]);
    } catch {
      setMessages((msgs) => [
        ...msgs,
        { from: "bot", text: "There was an error contacting support." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMicClick = () => {
    if (!browserSupportsSpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }
    listening
      ? SpeechRecognition.stopListening()
      : SpeechRecognition.startListening({ continuous: false });
  };

  return (
    <Box>
      <Fade in={!open}>
        <IconButton
          onClick={() => setOpen(true)}
          sx={{
            position: "fixed",
            bottom: 32,
            right: 32,
            background: "#2E3A4F",
            color: "#fff",
            boxShadow: 3,
            "&:hover": { background: "#1ABC9C" },
          }}
          size="large"
        >
          <ChatIcon />
        </IconButton>
      </Fade>

      <Fade in={open}>
        <Paper
          elevation={6}
          sx={{
            position: "fixed",
            bottom: 32,
            right: 32,
            width: 340,
            height: 480,
            display: "flex",
            flexDirection: "column",
            zIndex: 1300,
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <Box
            sx={{
              background: "#2E3A4F",
              color: "#fff",
              p: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Box
                component="img"
                src={intelliIcon}
                alt="ChatBot Logo"
                sx={{ width: 18, height: 18, mr: 1 }}
              />
              <Typography variant="subtitle1" fontWeight="bold">
                IDPilot
              </Typography>
            </Box>
            <IconButton
              size="small"
              onClick={() => setOpen(false)}
              sx={{ color: "#fff" }}
            >
              ×
            </IconButton>
          </Box>

          {/* Messages */}
          <Box
            sx={{
              flex: 1,
              p: 2,
              overflowY: "auto",
              background: "#f7fafd",
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            {messages.map((msg, idx) => (
              <Box
                key={idx}
                sx={{
                  alignSelf: msg.from === "user" ? "flex-end" : "flex-start",
                  background: msg.from === "user" ? "#1ABC9C" : "#e0e0e0",
                  color: msg.from === "user" ? "#fff" : "#222",
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 2,
                  maxWidth: "80%",
                  mb: 0.5,
                  fontSize: 15,
                  whiteSpace: "pre-line",
                  lineHeight: 1.4,
                  wordBreak: "break-word",
                }}
              >
                {msg.from === "bot" ? (
                  <ReactMarkdown
                    components={{
                      code({ inline, children, ...props }) {
                        return inline ? (
                          <code
                            style={{
                              background: "#f4f4f4",
                              borderRadius: 4,
                              padding: "2px 4px",
                            }}
                          >
                            {children}
                          </code>
                        ) : (
                          <Box sx={{ position: "relative" }}>
                            <pre
                              style={{
                                background: "#222",
                                color: "#fff",
                                borderRadius: 6,
                                padding: "10px",
                                overflowX: "auto",
                                fontSize: 13,
                                margin: 0,
                              }}
                            >
                              <code>{children}</code>
                            </pre>
                          </Box>
                        );
                      },
                    }}
                  >
                    {msg.text}
                  </ReactMarkdown>
                ) : (
                  msg.text
                )}
              </Box>
            ))}
            {isLoading && (
              <Box
                className="typing-indicator"
                sx={{ alignSelf: "flex-start" }}
              >
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </Box>
            )}
            <div ref={messagesEndRef} />
          </Box>

          {/* Input & Buttons */}
          <Box
            sx={{
              p: 1,
              borderTop: "1px solid #eee",
              display: "flex",
              gap: 1,
              bgcolor: "#fff",
            }}
          >
            <IconButton
              onClick={handleMicClick}
              disabled={isLoading}
              sx={{ color: listening ? "#FF1744" : "#1ABC9C" }}
            >
              <MicIcon />
            </IconButton>
            <TextField
              size="small"
              fullWidth
              placeholder="Type your message…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              disabled={isLoading}
              sx={{
                bgcolor: "#f7fafd",
                borderRadius: 2,
                "& .MuiOutlinedInput-root": { fontSize: 15 },
              }}
            />
            <IconButton
              color="primary"
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              sx={{
                bgcolor: "#1ABC9C",
                color: "#fff",
                "&:hover": { bgcolor: "#159c85" },
              }}
            >
              <SendIcon />
            </IconButton>
          </Box>
        </Paper>
      </Fade>
    </Box>
  );
};

export default ChatBot;
