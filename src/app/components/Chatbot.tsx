import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Sparkles, ShoppingBag, Palette, HelpCircle } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Chatbot() {
  const { showChatbot, setShowChatbot } = useApp();
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your CREOVATE assistant ✨ How can I help you today?",
      sender: "bot",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [showQuickReplies, setShowQuickReplies] = useState(true);

  const quickReplies = [
    {
      icon: ShoppingBag,
      text: "Suggest outfit",
      response:
        "Based on trending styles, I recommend checking out our Vintage Denim Jacket paired with minimalist basics! It's perfect for spring 2026. Want me to show you similar items?",
    },
    {
      icon: Palette,
      text: "Suggest craft ideas",
      response:
        "How about trying crochet bucket hats? They're super trendy right now! Or you could create custom pressed flower art - it's therapeutic and sells well. Which sounds more interesting?",
    },
    {
      icon: HelpCircle,
      text: "Help with order",
      response:
        "I can help with orders! You can track your order in the Profile tab > Orders section. Need help with a specific order? Just give me the order number!",
    },
  ];

  const handleQuickReply = (reply: typeof quickReplies[0]) => {
    const userMessage = {
      id: messages.length + 1,
      text: reply.text,
      sender: "user" as const,
    };

    const botResponse = {
      id: messages.length + 2,
      text: reply.response,
      sender: "bot" as const,
    };

    setMessages([...messages, userMessage, botResponse]);
    setShowQuickReplies(false);
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: "user" as const,
    };

    setMessages([...messages, userMessage]);
    setInputMessage("");

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: "Thanks for your message! I'm here to help. Let me find the best solution for you. 😊",
        sender: "bot" as const,
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {showChatbot && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowChatbot(false)}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
          />

          {/* Chatbot Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 20 }}
            className="fixed bottom-20 right-4 left-4 md:left-auto md:w-96 bg-white rounded-3xl shadow-2xl overflow-hidden z-50"
            style={{ maxHeight: "600px" }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-pink-500" />
                </div>
                <div>
                  <h3 className="font-bold text-white">CREOVATE Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs text-white/90">Online</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowChatbot(false)}
                className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Messages */}
            <div className="h-96 overflow-y-auto px-4 py-6 space-y-4">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.sender === "bot" && (
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                        : "bg-gray-100"
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </motion.div>
              ))}

              {/* Quick Replies */}
              {showQuickReplies && messages.length === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-2"
                >
                  <p className="text-xs text-gray-500 px-2">Quick options:</p>
                  {quickReplies.map((reply, index) => {
                    const Icon = reply.icon;
                    return (
                      <motion.button
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => handleQuickReply(reply)}
                        className="w-full flex items-center gap-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 rounded-xl transition-colors text-left"
                      >
                        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4 text-pink-500" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">
                          {reply.text}
                        </span>
                      </motion.button>
                    );
                  })}
                </motion.div>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-gray-200 px-4 py-3 bg-gray-50">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2.5 bg-white border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500 text-sm"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-2 text-center">
                Powered by CREOVATE AI ✨
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
