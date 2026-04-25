import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import {
  ChevronLeft,
  TrendingUp,
  DollarSign,
  Package,
  Star,
  Eye,
  Heart,
  ShoppingCart,
  Upload,
} from "lucide-react";

export default function SellerDashboard() {
  const navigate = useNavigate();
  const [timeframe, setTimeframe] = useState<"week" | "month" | "year">("month");

  const stats = {
    revenue: 3450.50,
    orders: 48,
    products: 23,
    rating: 4.9,
  };

  const recentOrders = [
    {
      id: "#12345",
      product: "Vintage Denim Jacket",
      customer: "Emma Wilson",
      amount: 89.99,
      status: "shipped",
      date: "2 days ago",
    },
    {
      id: "#12344",
      product: "Crochet Bucket Hat",
      customer: "Alex Rivera",
      amount: 35.00,
      status: "processing",
      date: "3 days ago",
    },
    {
      id: "#12343",
      product: "Minimalist Hoodie",
      customer: "Sarah Chen",
      amount: 65.00,
      status: "delivered",
      date: "5 days ago",
    },
  ];

  const topProducts = [
    {
      name: "Vintage Denim Jacket",
      sales: 24,
      revenue: 2159.76,
      views: 1245,
      likes: 234,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200",
    },
    {
      name: "Crochet Bucket Hat",
      sales: 18,
      revenue: 630.00,
      views: 892,
      likes: 156,
      image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=200",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 px-4 pt-8 pb-24">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Seller Dashboard</h1>
          <div className="w-10" />
        </div>

        {/* Timeframe Selector */}
        <div className="flex gap-2">
          {[
            { id: "week", label: "Week" },
            { id: "month", label: "Month" },
            { id: "year", label: "Year" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTimeframe(t.id as any)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                timeframe === t.id
                  ? "bg-white text-pink-600"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-4 -mt-20 mb-6 grid grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-4 shadow-lg"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div className="text-2xl font-bold mb-1">
            ${stats.revenue.toLocaleString()}
          </div>
          <div className="text-xs text-gray-500">Total Revenue</div>
          <div className="flex items-center gap-1 mt-2 text-green-600 text-xs">
            <TrendingUp className="w-3 h-3" />
            <span>+12% from last {timeframe}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-4 shadow-lg"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <Package className="w-5 h-5 text-purple-600" />
            </div>
          </div>
          <div className="text-2xl font-bold mb-1">{stats.orders}</div>
          <div className="text-xs text-gray-500">Orders</div>
          <div className="flex items-center gap-1 mt-2 text-purple-600 text-xs">
            <TrendingUp className="w-3 h-3" />
            <span>+8% from last {timeframe}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-4 shadow-lg"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-pink-600" />
            </div>
          </div>
          <div className="text-2xl font-bold mb-1">{stats.products}</div>
          <div className="text-xs text-gray-500">Active Products</div>
          <button
            onClick={() => navigate("/upload")}
            className="text-pink-600 text-xs font-semibold mt-2"
          >
            + Add New
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-4 shadow-lg"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
              <Star className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
          <div className="text-2xl font-bold mb-1">{stats.rating}</div>
          <div className="text-xs text-gray-500">Seller Rating</div>
          <div className="flex items-center gap-1 mt-2 text-yellow-600 text-xs">
            <Star className="w-3 h-3 fill-yellow-600" />
            <span>127 reviews</span>
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 mb-6">
        <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate("/upload")}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl p-4 flex items-center gap-3 shadow-lg hover:shadow-xl transition-shadow"
          >
            <Upload className="w-6 h-6" />
            <span className="font-semibold">Upload Product</span>
          </button>
          <button className="bg-white border-2 border-gray-200 rounded-2xl p-4 flex items-center gap-3 hover:border-pink-500 transition-colors">
            <Package className="w-6 h-6 text-gray-700" />
            <span className="font-semibold text-gray-700">View Orders</span>
          </button>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="px-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Recent Orders</h2>
          <button className="text-sm text-pink-600 font-semibold">
            View All
          </button>
        </div>

        <div className="space-y-3">
          {recentOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl p-4 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold">{order.id}</span>
                <span
                  className={`text-xs px-3 py-1 rounded-full font-semibold ${
                    order.status === "delivered"
                      ? "bg-green-100 text-green-700"
                      : order.status === "shipped"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {order.status}
                </span>
              </div>
              <h4 className="font-semibold text-sm mb-1">{order.product}</h4>
              <p className="text-xs text-gray-500 mb-2">
                Customer: {order.customer}
              </p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-pink-600">
                  ${order.amount}
                </span>
                <span className="text-xs text-gray-500">{order.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Products */}
      <div className="px-4 mb-6">
        <h2 className="text-lg font-bold mb-4">Top Selling Products</h2>

        <div className="space-y-4">
          {topProducts.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-4 shadow-sm"
            >
              <div className="flex gap-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-20 h-20 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-sm mb-2">
                    {product.name}
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1 text-gray-600">
                      <ShoppingCart className="w-3 h-3" />
                      <span>{product.sales} sales</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <DollarSign className="w-3 h-3" />
                      <span>${product.revenue}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Eye className="w-3 h-3" />
                      <span>{product.views} views</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Heart className="w-3 h-3" />
                      <span>{product.likes} likes</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
