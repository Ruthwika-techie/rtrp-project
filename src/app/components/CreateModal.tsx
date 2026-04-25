import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import {
  X,
  Image,
  Video,
  Palette,
  Upload,
} from "lucide-react";

interface CreateModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CreateModal({ open, onClose }: CreateModalProps) {
  const navigate = useNavigate();

  const options = [
    {
      icon: Image,
      title: "Upload Product",
      description: "Share your creations",
      gradient: "from-purple-500 to-pink-500",
      action: () => {
        onClose();
        navigate("/upload");
      },
    },
    {
      icon: Video,
      title: "Upload Reel",
      description: "Share short videos",
      gradient: "from-pink-500 to-orange-400",
      action: () => {
        onClose();
        navigate("/upload");
      },
    },
    {
      icon: Palette,
      title: "Create Design",
      description: "Use our design studio",
      gradient: "from-orange-400 to-yellow-400",
      action: () => {
        onClose();
        // Could navigate to a design studio page
        navigate("/upload");
      },
    },
    {
      icon: Upload,
      title: "Upload Craft Images",
      description: "Share your DIY projects",
      gradient: "from-green-400 to-cyan-400",
      action: () => {
        onClose();
        navigate("/upload");
      },
    },
  ];

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl p-6 pb-8"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Create</h2>
              <button
                onClick={onClose}
                className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Options Grid */}
            <div className="grid grid-cols-2 gap-4">
              {options.map((option, index) => {
                const Icon = option.icon;
                return (
                  <motion.button
                    key={option.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={option.action}
                    className="relative overflow-hidden rounded-2xl p-6 text-left group"
                  >
                    {/* Gradient Background */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${option.gradient} opacity-10 group-hover:opacity-20 transition-opacity`}
                    />

                    {/* Content */}
                    <div className="relative z-10">
                      <div
                        className={`w-14 h-14 bg-gradient-to-br ${option.gradient} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="font-bold mb-1">{option.title}</h3>
                      <p className="text-sm text-gray-600">
                        {option.description}
                      </p>
                    </div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 border-2 border-transparent group-hover:border-pink-500 rounded-2xl transition-colors" />
                  </motion.button>
                );
              })}
            </div>

            {/* Footer Text */}
            <p className="text-center text-sm text-gray-500 mt-6">
              Share your creativity with the CREOVATE community ✨
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
