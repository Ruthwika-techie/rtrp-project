import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import {
  Heart,
  MessageCircle,
  Share2,
  ShoppingBag,
  MoreVertical,
  Volume2,
  VolumeX,
} from "lucide-react";
import { reels, products } from "../data/products";

export default function Reels() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [muted, setMuted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const currentReel = reels[currentIndex];
  const product = products.find((p) => p.id === currentReel.productId);

  useEffect(() => {
    const handleScroll = (e: WheelEvent) => {
      if (e.deltaY > 0 && currentIndex < reels.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else if (e.deltaY < 0 && currentIndex > 0) {
        setCurrentIndex(currentIndex - 1);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("wheel", handleScroll);
      return () => container.removeEventListener("wheel", handleScroll);
    }
  }, [currentIndex]);

  const handleLike = () => {
    setLiked((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(currentReel.id)) {
        newSet.delete(currentReel.id);
      } else {
        newSet.add(currentReel.id);
      }
      return newSet;
    });
  };

  const isLiked = liked.has(currentReel.id);
  const displayLikes = isLiked ? currentReel.likes + 1 : currentReel.likes;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-black overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentReel.id}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 0.3 }}
          className="relative h-full"
        >
          {/* Video/Image Background */}
          <div className="absolute inset-0">
            <img
              src={currentReel.thumbnail}
              alt={currentReel.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
          </div>

          {/* Top Bar */}
          <div className="absolute top-0 left-0 right-0 z-20 p-4 flex items-center justify-between">
            <button
              onClick={() => navigate("/app")}
              className="text-white text-sm font-semibold"
            >
              ← Back
            </button>
            <button className="text-white">
              <MoreVertical className="w-6 h-6" />
            </button>
          </div>

          {/* Creator Info & Caption */}
          <div className="absolute bottom-20 left-0 right-0 z-20 p-4">
            <div className="flex items-center gap-3 mb-3">
              <img
                src={currentReel.creatorAvatar}
                alt={currentReel.creator}
                className="w-12 h-12 rounded-full border-2 border-white"
              />
              <div className="flex-1">
                <h3 className="text-white font-semibold">
                  {currentReel.creator}
                </h3>
                <button className="text-xs text-white/90 font-medium">
                  + Follow
                </button>
              </div>
            </div>

            <p className="text-white text-sm mb-3">{currentReel.title}</p>

            {/* Product Tag */}
            {product && (
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                onClick={() => navigate(`/product/${product.id}`)}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-3 flex items-center gap-3 cursor-pointer hover:bg-white/20 transition-colors"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <h4 className="text-white font-semibold text-sm">
                    {product.title}
                  </h4>
                  <p className="text-white/90 text-xs">${product.price}</p>
                </div>
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4 text-pink-500" />
                </div>
              </motion.div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="absolute right-4 bottom-32 z-20 flex flex-col gap-6">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleLike}
              className="flex flex-col items-center gap-1"
            >
              <motion.div
                animate={isLiked ? { scale: [1, 1.3, 1] } : {}}
                transition={{ duration: 0.3 }}
                className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  isLiked
                    ? "bg-pink-500"
                    : "bg-white/10 backdrop-blur-sm border border-white/20"
                }`}
              >
                <Heart
                  className={`w-6 h-6 ${
                    isLiked ? "text-white fill-white" : "text-white"
                  }`}
                />
              </motion.div>
              <span className="text-white text-xs font-semibold">
                {displayLikes >= 1000
                  ? `${(displayLikes / 1000).toFixed(1)}K`
                  : displayLikes}
              </span>
            </motion.button>

            <button className="flex flex-col items-center gap-1">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <span className="text-white text-xs font-semibold">
                {currentReel.comments}
              </span>
            </button>

            <button className="flex flex-col items-center gap-1">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center">
                <Share2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-white text-xs font-semibold">Share</span>
            </button>

            <button
              onClick={() => setMuted(!muted)}
              className="flex flex-col items-center gap-1"
            >
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center">
                {muted ? (
                  <VolumeX className="w-6 h-6 text-white" />
                ) : (
                  <Volume2 className="w-6 h-6 text-white" />
                )}
              </div>
            </button>
          </div>

          {/* Scroll Indicators */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-2">
            {reels.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-white h-8"
                    : "bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>

          {/* Swipe Up Hint */}
          {currentIndex < reels.length - 1 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 1,
                repeat: Infinity,
                repeatDelay: 2,
                duration: 0.8,
              }}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 text-white/60 text-xs flex items-center gap-1"
            >
              <span>Swipe up for more</span>
              <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 1, repeat: Infinity }}>
                ↑
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
