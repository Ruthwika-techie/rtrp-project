import { Outlet, useNavigate, useLocation } from "react-router";
import { Home, Search, PlusCircle, Video, User } from "lucide-react";
import { useState } from "react";
import CreateModal from "../components/CreateModal";
import Chatbot from "../components/Chatbot";

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showCreateModal, setShowCreateModal] = useState(false);

  const navItems = [
    { path: "/app", icon: Home, label: "Home" },
    { path: "/app/explore", icon: Search, label: "Explore" },
    { path: "create", icon: PlusCircle, label: "Create", isModal: true },
    { path: "/app/reels", icon: Video, label: "Reels" },
    { path: "/app/profile", icon: User, label: "Profile" },
  ];

  const handleNavClick = (item: typeof navItems[0]) => {
    if (item.isModal) {
      setShowCreateModal(true);
    } else {
      navigate(item.path);
    }
  };

  const isActive = (path: string) => {
    if (path === "/app") {
      return location.pathname === "/app";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Outlet />

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-inset-bottom z-50">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex items-center justify-around py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = !item.isModal && isActive(item.path);
              
              return (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item)}
                  className="flex flex-col items-center gap-1 py-2 px-4 group"
                >
                  <div
                    className={`transition-all ${
                      active
                        ? "text-pink-500"
                        : item.isModal
                        ? "text-pink-500"
                        : "text-gray-400 group-hover:text-gray-600"
                    }`}
                  >
                    {item.isModal ? (
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center -mt-4 shadow-lg">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                  </div>
                  {!item.isModal && (
                    <span
                      className={`text-xs font-medium ${
                        active ? "text-pink-500" : "text-gray-500"
                      }`}
                    >
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Create Modal */}
      <CreateModal open={showCreateModal} onClose={() => setShowCreateModal(false)} />

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
}
