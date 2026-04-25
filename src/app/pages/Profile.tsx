import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import {
  Settings,
  Grid,
  ShoppingBag,
  Heart,
  Video,
  Package,
  ChevronRight,
  LogOut,
  Edit,
} from "lucide-react";
import { products, reels } from "../data/products";
import { useApp } from "../context/AppContext";

export default function Profile() {
  const navigate = useNavigate();
  const { uploadedProducts, savedItems } = useApp();
  const [activeTab, setActiveTab] = useState<"products" | "orders" | "saved" | "reels">("products");

  const myProducts = uploadedProducts.slice(0, 3);
  const myOrders = products.slice(0, 2);
  const mySavedItems = products.filter(p => savedItems.includes(p.id));
  const myReels = reels.slice(0, 3);

  const tabs = [
    { id: "products", label: "My Products", icon: Grid },
    { id: "orders", label: "Orders", icon: Package },
    { id: "saved", label: "Saved", icon: Heart },
    { id: "reels", label: "Reels", icon: Video },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 px-4 pt-8 pb-20">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Profile</h1>
          <button
            onClick={() => navigate("/login")}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <Settings className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="px-4 -mt-16 mb-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-3xl p-6 shadow-xl"
        >
          <div className="flex items-start gap-4">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200"
                alt="Profile"
                className="w-24 h-24 rounded-2xl object-cover"
              />
              <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center shadow-lg">
                <Edit className="w-4 h-4 text-white" />
              </button>
            </div>

            <div className="flex-1">
              <h2 className="text-xl font-bold mb-1">Sarah Chen</h2>
              <p className="text-gray-500 text-sm mb-3">@sarahcreates</p>

              <div className="flex gap-4">
                <div>
                  <div className="text-lg font-bold">156</div>
                  <div className="text-xs text-gray-500">Products</div>
                </div>
                <div>
                  <div className="text-lg font-bold">12.5K</div>
                  <div className="text-xs text-gray-500">Followers</div>
                </div>
                <div>
                  <div className="text-lg font-bold">892</div>
                  <div className="text-xs text-gray-500">Following</div>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 text-sm text-gray-600">
            Fashion enthusiast & DIY creator ✨<br />
            Sharing my love for unique styles 🎨
          </p>

          <div className="flex gap-3 mt-4">
            <button className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full py-3 font-semibold text-sm">
              Edit Profile
            </button>
            <button
              onClick={() => navigate("/seller")}
              className="flex-1 border-2 border-pink-500 text-pink-500 rounded-full py-3 font-semibold text-sm"
            >
              Seller Dashboard
            </button>
          </div>
        </motion.div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto px-4 mb-6 scrollbar-hide">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-none flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="px-4">
        {activeTab === "products" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">My Creations</h3>
              <button
                onClick={() => navigate("/upload")}
                className="text-sm text-pink-600 font-semibold"
              >
                Upload New
              </button>
            </div>

            {myProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {myProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm"
                  >
                    <div className="aspect-square relative overflow-hidden bg-gray-100">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <h4 className="font-semibold text-sm mb-1">
                        {product.title}
                      </h4>
                      <p className="text-pink-600 font-bold text-sm">
                        ${product.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Grid className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="font-semibold mb-2">No products yet</h3>
                <p className="text-sm text-gray-500 mb-4">
                  Start creating and upload your first product
                </p>
                <button
                  onClick={() => navigate("/upload")}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2.5 rounded-full font-semibold text-sm"
                >
                  Upload Product
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === "orders" && (
          <div>
            <h3 className="font-bold mb-4">My Orders</h3>
            <div className="space-y-3">
              {myOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white rounded-2xl p-4 flex gap-4"
                >
                  <img
                    src={order.image}
                    alt={order.title}
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm mb-1">
                      {order.title}
                    </h4>
                    <p className="text-xs text-gray-500 mb-2">
                      Order #12345 • Delivered
                    </p>
                    <p className="text-sm font-bold text-pink-600">
                      ${order.price}
                    </p>
                  </div>
                  <button className="text-pink-600">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "saved" && (
          <div>
            <h3 className="font-bold mb-4">Saved Items</h3>
            {mySavedItems.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {mySavedItems.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm cursor-pointer"
                  >
                    <div className="aspect-square relative overflow-hidden bg-gray-100">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3">
                      <h4 className="font-semibold text-sm mb-1">
                        {product.title}
                      </h4>
                      <p className="text-pink-600 font-bold text-sm">
                        ${product.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="font-semibold mb-2">No saved items</h3>
                <p className="text-sm text-gray-500">
                  Save your favorite items to see them here
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === "reels" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">My Reels</h3>
              <button
                onClick={() => navigate("/upload")}
                className="text-sm text-pink-600 font-semibold"
              >
                Upload Reel
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {myReels.map((reel) => (
                <div
                  key={reel.id}
                  className="aspect-[9/16] rounded-xl overflow-hidden relative bg-gray-100 cursor-pointer"
                  onClick={() => navigate("/app/reels")}
                >
                  <img
                    src={reel.thumbnail}
                    alt={reel.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-2 left-2 right-2">
                    <div className="flex items-center gap-1 text-white text-xs">
                      <Heart className="w-3 h-3" />
                      <span>{(reel.likes / 1000).toFixed(1)}K</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="px-4 mt-8">
        <h3 className="font-bold mb-4">Quick Actions</h3>
        <div className="bg-white rounded-2xl overflow-hidden">
          <button
            onClick={() => navigate("/seller")}
            className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-purple-600" />
              </div>
              <span className="font-medium">Seller Dashboard</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-t border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                <Settings className="w-5 h-5 text-pink-600" />
              </div>
              <span className="font-medium">Settings & Privacy</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button
            onClick={() => navigate("/login")}
            className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-t border-gray-100"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <LogOut className="w-5 h-5 text-red-600" />
              </div>
              <span className="font-medium text-red-600">Log Out</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
