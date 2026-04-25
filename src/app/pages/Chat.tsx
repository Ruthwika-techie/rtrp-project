import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { useNavigate, useParams } from "react-router";
import {
  ChevronLeft,
  Send,
  Image,
  Smile,
  MoreVertical,
} from "lucide-react";
import { products } from "../data/products";

export default function Chat() {
  const { sellerId } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm interested in this product. Is it still available?",
      sender: "user",
      time: "10:30 AM",
    },
    {
      id: 2,
      text: "Hello! Yes, it's available 😊",
      sender: "seller",
      time: "10:32 AM",
    },
    {
      id: 3,
      text: "That's great! Can you tell me more about the materials used?",
      sender: "user",
      time: "10:33 AM",
    },
    {
      id: 4,
      text: "Of course! It's made from 100% organic cotton with eco-friendly dyes. Very comfortable and sustainable!",
      sender: "seller",
      time: "10:34 AM",
      typing: false,
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const product = products.find((p) => p.id === sellerId);
  const seller = {
    name: product?.creator || "Luna Style Co.",
    avatar: product?.creatorAvatar || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
    online: true,
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!message.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      text: message,
      sender: "user" as const,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages([...messages, newMessage]);
    setMessage("");

    // Simulate seller typing
    setIsTyping(true);
    setTimeout(() => {
      const reply = {
        id: messages.length + 2,
        text: "Thanks for your message! I'll get back to you soon.",
        sender: "seller" as const,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, reply]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 flex-1">
            <div className="relative">
              <img
                src={seller.avatar}
                alt={seller.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              {seller.online && (
                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full" />
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">{seller.name}</h3>
              <p className="text-xs text-gray-500">
                {seller.online ? "Online" : "Offline"}
              </p>
            </div>
          </div>

          <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
            <MoreVertical className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* Product Preview */}
      {product && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border-b border-gray-200 px-4 py-3"
        >
          <div
            onClick={() => navigate(`/product/${product.id}`)}
            className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 rounded-xl p-2 -m-2 transition-colors"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-14 h-14 rounded-xl object-cover"
            />
            <div className="flex-1">
              <h4 className="font-semibold text-sm line-clamp-1">
                {product.title}
              </h4>
              <p className="text-pink-600 font-bold text-sm">
                ${product.price}
              </p>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400 rotate-180" />
          </div>
        </motion.div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${
              msg.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[75%] ${
                msg.sender === "user" ? "order-2" : "order-1"
              }`}
            >
              <div
                className={`rounded-2xl px-4 py-3 ${
                  msg.sender === "user"
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                    : "bg-white border border-gray-200"
                }`}
              >
                <p className="text-sm">{msg.text}</p>
              </div>
              <p
                className={`text-xs text-gray-500 mt-1 px-2 ${
                  msg.sender === "user" ? "text-right" : "text-left"
                }`}
              >
                {msg.time}
              </p>
            </div>
          </motion.div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
              <div className="flex gap-1">
                <motion.div
                  className="w-2 h-2 bg-gray-400 rounded-full"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                />
                <motion.div
                  className="w-2 h-2 bg-gray-400 rounded-full"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                />
                <motion.div
                  className="w-2 h-2 bg-gray-400 rounded-full"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 px-4 py-3">
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
            <Image className="w-5 h-5 text-gray-600" />
          </button>

          <div className="flex-1 relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type a message..."
              className="w-full px-4 py-3 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500 pr-12"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors">
              <Smile className="w-4 h-4 text-gray-600" />
            </button>
          </div>

          <button
            onClick={handleSend}
            disabled={!message.trim()}
            className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
