import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import {
  ChevronLeft,
  Image as ImageIcon,
  Video,
  Upload,
  Tag,
  DollarSign,
  FileText,
  Sparkles,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { toast } from "sonner";

export default function UploadProduct() {
  const navigate = useNavigate();
  const { addProduct } = useApp();
  const [uploadType, setUploadType] = useState<"product" | "reel">("product");
  const [category, setCategory] = useState<"fashion" | "art" | "craft">("fashion");
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);

    setTimeout(() => {
      const newProduct = {
        id: `new-${Date.now()}`,
        title,
        price: parseFloat(price),
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
        category,
        creator: "You",
        creatorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
        description,
        likes: 0,
      };

      addProduct(newProduct);
      setUploading(false);
      toast.success("Product uploaded successfully!");
      navigate("/app/profile");
    }, 2000);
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
            <h1 className="text-xl font-bold">Upload Creation</h1>
            <p className="text-sm text-gray-500">Share your work</p>
          </div>
        </div>
      </div>

      {/* Upload Type Selector */}
      <div className="px-4 pt-6 pb-4">
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setUploadType("product")}
            className={`p-4 rounded-2xl border-2 transition-all ${
              uploadType === "product"
                ? "border-pink-500 bg-pink-50"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <ImageIcon className="w-8 h-8 mx-auto mb-2 text-pink-500" />
            <div className="text-sm font-semibold">Product</div>
            <div className="text-xs text-gray-500">Clothes, art, crafts</div>
          </button>
          <button
            onClick={() => setUploadType("reel")}
            className={`p-4 rounded-2xl border-2 transition-all ${
              uploadType === "reel"
                ? "border-pink-500 bg-pink-50"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <Video className="w-8 h-8 mx-auto mb-2 text-pink-500" />
            <div className="text-sm font-semibold">Reel</div>
            <div className="text-xs text-gray-500">Short video</div>
          </button>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="px-4 space-y-6">
        {/* Image/Video Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {uploadType === "product" ? "Product Images" : "Video"}
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-pink-500 transition-colors cursor-pointer bg-white">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Upload className="w-8 h-8 text-pink-500" />
            </div>
            <h3 className="font-semibold mb-1">
              Click to upload {uploadType === "product" ? "images" : "video"}
            </h3>
            <p className="text-sm text-gray-500">
              {uploadType === "product"
                ? "PNG, JPG up to 10MB each"
                : "MP4, MOV up to 50MB"}
            </p>
          </div>
        </div>

        {/* Category */}
        {uploadType === "product" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Category
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: "fashion", label: "Fashion", emoji: "👗" },
                { id: "art", label: "Art", emoji: "🎨" },
                { id: "craft", label: "Craft", emoji: "🧶" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id as any)}
                  className={`p-4 rounded-2xl border-2 transition-all ${
                    category === cat.id
                      ? "border-pink-500 bg-pink-50"
                      : "border-gray-200 hover:border-gray-300 bg-white"
                  }`}
                >
                  <div className="text-2xl mb-1">{cat.emoji}</div>
                  <div className="text-sm font-semibold">{cat.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4" />
              Title
            </div>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Give your creation a catchy title"
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500"
            required
          />
        </div>

        {/* Price */}
        {uploadType === "product" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Price
              </div>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                $
              </span>
              <input
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                className="w-full pl-8 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500"
                required
              />
            </div>
          </div>
        )}

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Description
            </div>
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your creation, materials used, sizing, etc."
            rows={4}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
            required
          />
        </div>

        {/* Additional Options */}
        <div className="bg-purple-50 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <h3 className="font-semibold text-purple-900">
              Optional Features
            </h3>
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                className="w-4 h-4 text-pink-500 rounded border-gray-300 focus:ring-pink-500"
              />
              <span className="text-sm text-gray-700">
                Allow customization (color, text)
              </span>
            </label>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                className="w-4 h-4 text-pink-500 rounded border-gray-300 focus:ring-pink-500"
              />
              <span className="text-sm text-gray-700">
                Eco-friendly materials
              </span>
            </label>
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                className="w-4 h-4 text-pink-500 rounded border-gray-300 focus:ring-pink-500"
              />
              <span className="text-sm text-gray-700">Made to order</span>
            </label>
          </div>
        </div>
      </form>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40">
        <button
          onClick={handleSubmit}
          disabled={uploading || !title || (uploadType === "product" && !price)}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl py-4 font-semibold shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Uploading...
            </div>
          ) : (
            `Publish ${uploadType === "product" ? "Product" : "Reel"}`
          )}
        </button>
      </div>
    </div>
  );
}
