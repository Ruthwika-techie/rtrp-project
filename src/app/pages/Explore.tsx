import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Search, SlidersHorizontal, Heart } from "lucide-react";
import { products } from "../data/products";
import Masonry from "react-responsive-masonry";

export default function Explore() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", label: "All", emoji: "✨" },
    { id: "fashion", label: "Fashion", emoji: "👗" },
    { id: "art", label: "Art", emoji: "🎨" },
    { id: "craft", label: "Crafts", emoji: "🧶" },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.creator.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white pb-6">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 pb-4">
        <div className="px-4 pt-4">
          <h1 className="text-2xl font-bold mb-4">Explore</h1>

          {/* Search */}
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search creations..."
                className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            </div>
            <button className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center hover:bg-gray-200 transition-colors">
              <SlidersHorizontal className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto px-4 mt-4 pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex-none px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                selectedCategory === category.id
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <span className="mr-2">{category.emoji}</span>
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className="px-4 py-4">
        <p className="text-sm text-gray-500">
          {filteredProducts.length} creations found
        </p>
      </div>

      {/* Masonry Grid */}
      <div className="px-4">
        <Masonry columnsCount={2} gutter="16px">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => navigate(`/product/${product.id}`)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="relative overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart className="w-4 h-4 text-gray-600" />
                </div>
              </div>
              <div className="p-3">
                <h4 className="font-semibold text-sm mb-1 line-clamp-2">
                  {product.title}
                </h4>
                <div className="flex items-center gap-2 mb-2">
                  <img
                    src={product.creatorAvatar}
                    alt={product.creator}
                    className="w-5 h-5 rounded-full"
                  />
                  <p className="text-xs text-gray-500">{product.creator}</p>
                </div>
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
        </Masonry>
      </div>

      {filteredProducts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Search className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold mb-2">No results found</h3>
          <p className="text-gray-500 text-center px-8">
            Try adjusting your search or filters
          </p>
        </div>
      )}
    </div>
  );
}
