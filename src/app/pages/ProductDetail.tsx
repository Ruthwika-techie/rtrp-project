import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate, useParams } from "react-router";
import {
  Heart,
  Share2,
  ShoppingCart,
  MessageCircle,
  Palette,
  ChevronLeft,
  Star,
  Check,
} from "lucide-react";
import { products } from "../data/products";
import { useApp } from "../context/AppContext";
import { toast } from "sonner";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, savedItems, toggleSave } = useApp();
  const [selectedImage, setSelectedImage] = useState(0);
  const [showAddedToCart, setShowAddedToCart] = useState(false);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Product not found</p>
      </div>
    );
  }

  const isSaved = savedItems.includes(product.id);
  const images = product.images || [product.image];

  const handleAddToCart = () => {
    addToCart(product);
    setShowAddedToCart(true);
    toast.success("Added to cart!");
    setTimeout(() => setShowAddedToCart(false), 2000);
  };

  const handleCustomize = () => {
    navigate(`/customize/${product.id}`);
  };

  const handleChat = () => {
    navigate(`/chat/${product.id}`);
  };

  const reviews = [
    {
      id: 1,
      name: "Emma Wilson",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
      rating: 5,
      comment: "Absolutely love this! The quality is amazing and shipping was fast.",
      date: "2 days ago",
    },
    {
      id: 2,
      name: "Alex Rivera",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
      rating: 5,
      comment: "Exactly as described. The creator was very helpful!",
      date: "1 week ago",
    },
  ];

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-gray-200">
        <div className="px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleSave(product.id)}
              className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <Heart
                className={`w-5 h-5 ${
                  isSaved ? "fill-pink-500 text-pink-500" : "text-gray-700"
                }`}
              />
            </button>
            <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
              <Share2 className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="relative">
        <motion.div
          className="aspect-square bg-gray-100 overflow-hidden"
          layoutId={`product-${product.id}`}
        >
          <img
            src={images[selectedImage]}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Image Thumbnails */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 px-4">
            {images.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                  selectedImage === index
                    ? "border-white scale-110 shadow-lg"
                    : "border-white/50"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="px-4 py-6">
        {/* Category Badge */}
        <div className="mb-3">
          <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
            {product.category === "fashion"
              ? "👗 Fashion"
              : product.category === "art"
              ? "🎨 Art"
              : "🧶 Handmade"}
          </span>
        </div>

        {/* Title & Price */}
        <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
        <div className="flex items-center justify-between mb-4">
          <div className="text-3xl font-bold text-pink-600">
            ${product.price}
          </div>
          <div className="flex items-center gap-1 text-sm">
            <Heart className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600">{product.likes} likes</span>
          </div>
        </div>

        {/* Creator Info */}
        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl mb-6">
          <img
            src={product.creatorAvatar}
            alt={product.creator}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <h3 className="font-semibold text-sm">{product.creator}</h3>
            <p className="text-xs text-gray-500">Creator</p>
          </div>
          <button
            onClick={handleChat}
            className="px-4 py-2 border-2 border-pink-500 text-pink-500 rounded-full text-sm font-semibold"
          >
            Chat
          </button>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="font-bold mb-2">Description</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Features */}
        <div className="mb-6 space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
              <Check className="w-3 h-3 text-green-600" />
            </div>
            <span className="text-gray-700">Handmade with care</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
              <Check className="w-3 h-3 text-green-600" />
            </div>
            <span className="text-gray-700">Eco-friendly materials</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
              <Check className="w-3 h-3 text-green-600" />
            </div>
            <span className="text-gray-700">Fast shipping available</span>
          </div>
          {product.customizable && (
            <div className="flex items-center gap-2 text-sm">
              <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center">
                <Palette className="w-3 h-3 text-purple-600" />
              </div>
              <span className="text-purple-700 font-semibold">
                Customization available
              </span>
            </div>
          )}
        </div>

        {/* Reviews */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">Reviews</h3>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">4.9</span>
              <span className="text-gray-500 text-sm">(127)</span>
            </div>
          </div>

          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="bg-gray-50 rounded-2xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm">{review.name}</h4>
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-3 h-3 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-500">
                        {review.date}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-600">{review.comment}</p>
              </div>
            ))}
          </div>

          <button className="w-full mt-4 py-3 text-center text-pink-600 font-semibold text-sm">
            See All Reviews
          </button>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40">
        <div className="flex gap-3">
          {product.customizable && (
            <button
              onClick={handleCustomize}
              className="flex-1 bg-purple-100 text-purple-700 rounded-2xl py-4 flex items-center justify-center gap-2 font-semibold"
            >
              <Palette className="w-5 h-5" />
              Customize
            </button>
          )}
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl py-4 flex items-center justify-center gap-2 font-semibold shadow-lg hover:shadow-xl transition-shadow"
          >
            <ShoppingCart className="w-5 h-5" />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Added to Cart Notification */}
      <AnimatePresence>
        {showAddedToCart && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-4 right-4 z-50"
          >
            <div className="bg-green-500 text-white rounded-2xl p-4 flex items-center gap-3 shadow-2xl">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Check className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold">Added to cart!</h4>
                <p className="text-sm text-white/90">View cart to checkout</p>
              </div>
              <button
                onClick={() => navigate("/cart")}
                className="bg-white text-green-500 px-4 py-2 rounded-full text-sm font-semibold"
              >
                View
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
