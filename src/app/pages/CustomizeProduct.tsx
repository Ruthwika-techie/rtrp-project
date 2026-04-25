import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate, useParams } from "react-router";
import {
  ChevronLeft,
  Palette,
  Type,
  Image,
  Check,
  ShoppingCart,
} from "lucide-react";
import { products } from "../data/products";
import { useApp } from "../context/AppContext";
import { toast } from "sonner";

export default function CustomizeProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useApp();
  const product = products.find((p) => p.id === id);

  const [selectedColor, setSelectedColor] = useState("#9333ea");
  const [customText, setCustomText] = useState("");
  const [showTextInput, setShowTextInput] = useState(false);

  if (!product) {
    return <div>Product not found</div>;
  }

  const colors = [
    { name: "Purple", value: "#9333ea" },
    { name: "Pink", value: "#ec4899" },
    { name: "Orange", value: "#fb923c" },
    { name: "Blue", value: "#3b82f6" },
    { name: "Green", value: "#10b981" },
    { name: "Black", value: "#000000" },
    { name: "White", value: "#ffffff" },
  ];

  const handleAddToCart = () => {
    const customization = {
      color: colors.find((c) => c.value === selectedColor)?.name,
      text: customText,
    };
    addToCart(product, customization);
    toast.success("Customized product added to cart!");
    navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">Customize</h1>
            <p className="text-sm text-gray-500">{product.title}</p>
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="p-6">
        <motion.div
          layout
          className="aspect-square bg-white rounded-3xl overflow-hidden shadow-xl mb-6 relative"
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{ backgroundColor: selectedColor }}
          />
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          {customText && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-lg"
            >
              <p
                className="font-bold text-xl"
                style={{ color: selectedColor }}
              >
                {customText}
              </p>
            </motion.div>
          )}
        </motion.div>

        <div className="bg-purple-100 rounded-2xl p-4 mb-6">
          <p className="text-sm text-purple-900">
            ✨ Live preview - Your customizations will be applied exactly as
            shown
          </p>
        </div>
      </div>

      {/* Customization Options */}
      <div className="px-4 space-y-6">
        {/* Color Selection */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Palette className="w-5 h-5 text-purple-600" />
            <h3 className="font-bold text-lg">Choose Color</h3>
          </div>

          <div className="grid grid-cols-7 gap-3">
            {colors.map((color) => (
              <button
                key={color.value}
                onClick={() => setSelectedColor(color.value)}
                className="relative aspect-square rounded-full border-4 transition-all"
                style={{
                  backgroundColor: color.value,
                  borderColor:
                    selectedColor === color.value ? "#ec4899" : "#e5e7eb",
                  boxShadow:
                    selectedColor === color.value
                      ? "0 0 0 2px white, 0 0 0 4px #ec4899"
                      : "none",
                }}
              >
                {selectedColor === color.value && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <Check
                      className={`w-4 h-4 ${
                        color.value === "#ffffff" || color.value === "#fb923c"
                          ? "text-gray-800"
                          : "text-white"
                      }`}
                    />
                  </motion.div>
                )}
              </button>
            ))}
          </div>

          <p className="mt-3 text-sm text-gray-600">
            Selected: <span className="font-semibold">{colors.find((c) => c.value === selectedColor)?.name}</span>
          </p>
        </div>

        {/* Add Text */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Type className="w-5 h-5 text-pink-600" />
            <h3 className="font-bold text-lg">Add Custom Text</h3>
          </div>

          <button
            onClick={() => setShowTextInput(!showTextInput)}
            className="w-full bg-white border-2 border-dashed border-gray-300 rounded-2xl py-4 text-center text-gray-600 hover:border-pink-500 hover:text-pink-600 transition-colors"
          >
            {showTextInput ? "Hide Text Input" : "+ Add Text"}
          </button>

          {showTextInput && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4"
            >
              <input
                type="text"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Enter your text (max 20 chars)"
                maxLength={20}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
              <p className="mt-2 text-xs text-gray-500">
                {customText.length}/20 characters
              </p>
            </motion.div>
          )}
        </div>

        {/* Upload Design */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Image className="w-5 h-5 text-orange-600" />
            <h3 className="font-bold text-lg">Upload Your Design</h3>
          </div>

          <button className="w-full bg-white border-2 border-dashed border-gray-300 rounded-2xl py-8 text-center text-gray-600 hover:border-orange-500 hover:text-orange-600 transition-colors">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                <Image className="w-6 h-6" />
              </div>
              <span className="font-medium">Click to upload image</span>
              <span className="text-xs">PNG, JPG up to 10MB</span>
            </div>
          </button>
        </div>

        {/* Price Info */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Base Price</span>
            <span className="font-semibold">${product.price}</span>
          </div>
          {(customText || selectedColor !== "#9333ea") && (
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Customization</span>
              <span className="font-semibold text-purple-600">+$5.00</span>
            </div>
          )}
          <div className="flex items-center justify-between pt-2 border-t border-gray-200">
            <span className="font-bold">Total</span>
            <span className="font-bold text-pink-600 text-xl">
              ${((customText || selectedColor !== "#9333ea") ? product.price + 5 : product.price).toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40">
        <button
          onClick={handleAddToCart}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl py-4 font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-2"
        >
          <ShoppingCart className="w-5 h-5" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
