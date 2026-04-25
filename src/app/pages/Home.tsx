import { motion } from "motion/react";
import { useNavigate } from "react-router";
import {
  Sparkles,
  TrendingUp,
  ShoppingBag,
  Palette,
  Award,
  Heart,
  MessageCircle,
  ShoppingCart,
  Bell,
} from "lucide-react";
import { products, reels } from "../data/products";
import { useApp } from "../context/AppContext";

export default function Home() {
  const navigate = useNavigate();
  const { setShowChatbot } = useApp();

  const trendingProducts = products.slice(0, 6);
  const fashionProducts = products.filter((p) => p.category === "fashion").slice(0, 4);
  const artProducts = products.filter((p) => p.category === "art");
  const craftProducts = products.filter((p) => p.category === "craft").slice(0, 4);
  const featuredReels = reels.slice(0, 3);

  const creators = [
    {
      name: "Luna Style Co.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
      category: "Fashion",
      followers: "12.5K",
    },
    {
      name: "Kai Martinez",
      avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=100",
      category: "Art",
      followers: "8.9K",
    },
    {
      name: "Cozy Hooks",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100",
      category: "Crochet",
      followers: "15.2K",
    },
    {
      name: "Boho Home",
      avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100",
      category: "Crafts",
      followers: "10.1K",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-pink-50 to-white">
      {/* Header */}
      <motion.header
        className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
      >
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  CREOVATE
                </h1>
                <p className="text-xs text-gray-500">Discover creativity</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate("/cart")}
                className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                <span className="absolute top-0 right-0 w-5 h-5 bg-pink-500 rounded-full text-white text-xs flex items-center justify-center">
                  0
                </span>
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Bell className="w-6 h-6 text-gray-700" />
              </button>
            </div>
          </div>

          {/* Search bar */}
          <div className="mt-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search fashion, art, crafts..."
                onClick={() => navigate("/app/explore")}
                className="w-full pl-4 pr-4 py-3 bg-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                readOnly
              />
            </div>
          </div>
        </div>
      </motion.header>

      {/* Hero Banner */}
      <motion.section
        className="px-4 pt-6 pb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="relative h-48 rounded-3xl overflow-hidden bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 p-6 flex items-center">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-2">
              Discover<br />Unique Styles
            </h2>
            <p className="text-white/90 mb-4">Fashion, Art & Handmade</p>
            <button
              onClick={() => navigate("/app/explore")}
              className="bg-white text-pink-600 px-6 py-2.5 rounded-full font-semibold text-sm shadow-lg hover:shadow-xl transition-shadow"
            >
              Explore Now
            </button>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20">
            <div className="absolute top-4 right-4 w-32 h-32 bg-white rounded-full blur-2xl" />
            <div className="absolute bottom-4 right-8 w-24 h-24 bg-white rounded-full blur-2xl" />
          </div>
        </div>
      </motion.section>

      {/* Trending Section */}
      <section className="px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-pink-500" />
            <h3 className="text-xl font-bold">Trending Now</h3>
          </div>
          <button
            onClick={() => navigate("/app/explore")}
            className="text-sm text-pink-600 font-semibold"
          >
            See All
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {trendingProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => navigate(`/product/${product.id}`)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="aspect-square relative overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full p-1.5">
                  <Heart className="w-4 h-4 text-gray-600" />
                </div>
              </div>
              <div className="p-3">
                <h4 className="font-semibold text-sm mb-1 line-clamp-1">
                  {product.title}
                </h4>
                <p className="text-xs text-gray-500 mb-2">{product.creator}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-pink-600">
                    ${product.price}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Heart className="w-3 h-3" />
                    <span>{product.likes}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Reels */}
      <section className="px-4 py-6 bg-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-xl font-bold">Featured Reels</h3>
          </div>
          <button
            onClick={() => navigate("/app/reels")}
            className="text-sm text-pink-600 font-semibold"
          >
            Watch All
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {featuredReels.map((reel) => (
            <div
              key={reel.id}
              onClick={() => navigate("/app/reels")}
              className="flex-none w-32 cursor-pointer group"
            >
              <div className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-gray-100">
                <img
                  src={reel.thumbnail}
                  alt={reel.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="flex items-center gap-2 mb-2">
                    <img
                      src={reel.creatorAvatar}
                      alt={reel.creator}
                      className="w-6 h-6 rounded-full border-2 border-white"
                    />
                  </div>
                  <p className="text-white text-xs font-medium line-clamp-2">
                    {reel.title}
                  </p>
                  <div className="flex items-center gap-3 mt-1 text-white/90 text-xs">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3" />
                      {(reel.likes / 1000).toFixed(1)}K
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fashion Collection */}
      <section className="px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-purple-500" />
            <h3 className="text-xl font-bold">Fashion</h3>
          </div>
          <button
            onClick={() => navigate("/app/explore")}
            className="text-sm text-pink-600 font-semibold"
          >
            See All
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {fashionProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="aspect-[3/4] relative overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-3">
                <h4 className="font-semibold text-sm mb-1 line-clamp-1">
                  {product.title}
                </h4>
                <p className="text-pink-600 font-bold text-sm">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Arts & Crafts */}
      <section className="px-4 py-6 bg-gradient-to-br from-orange-50 to-pink-50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-orange-500" />
            <h3 className="text-xl font-bold">Arts & Crafts</h3>
          </div>
          <button
            onClick={() => navigate("/app/explore")}
            className="text-sm text-pink-600 font-semibold"
          >
            See All
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {craftProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="aspect-square relative overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-3">
                <h4 className="font-semibold text-sm mb-1 line-clamp-1">
                  {product.title}
                </h4>
                <p className="text-xs text-gray-500 mb-1">{product.creator}</p>
                <p className="text-pink-600 font-bold text-sm">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Creators */}
      <section className="px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-500" />
            <h3 className="text-xl font-bold">Featured Creators</h3>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {creators.map((creator) => (
            <div
              key={creator.name}
              className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex flex-col items-center text-center">
                <img
                  src={creator.avatar}
                  alt={creator.name}
                  className="w-20 h-20 rounded-full object-cover mb-3 ring-4 ring-pink-100"
                />
                <h4 className="font-semibold text-sm mb-1">{creator.name}</h4>
                <p className="text-xs text-gray-500 mb-2">{creator.category}</p>
                <p className="text-xs text-pink-600 font-semibold">
                  {creator.followers} followers
                </p>
                <button className="mt-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-xs font-semibold">
                  Follow
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Weekly Challenge Banner */}
      <section className="px-4 py-6 mb-6">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-6 text-white relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full -mr-8 -mt-8" />
          <div className="absolute left-0 bottom-0 w-24 h-24 bg-white/10 rounded-full -ml-8 -mb-8" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-6 h-6" />
              <span className="text-sm font-semibold">Weekly Challenge</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">
              #SpringVibes2026
            </h3>
            <p className="text-white/90 mb-4 text-sm">
              Share your spring-inspired creations and win prizes!
            </p>
            <button className="bg-white text-pink-600 px-6 py-2.5 rounded-full font-semibold text-sm shadow-lg">
              Join Challenge
            </button>
          </div>
        </div>
      </section>

      {/* Chatbot FAB */}
      <button
        onClick={() => setShowChatbot(true)}
        className="fixed bottom-24 right-4 w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center z-40"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
