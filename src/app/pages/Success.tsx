import { useEffect } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { CheckCircle, Package, Home } from "lucide-react";
import confetti from "canvas-confetti";

export default function Success() {
  const navigate = useNavigate();

  useEffect(() => {
    // Confetti animation
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#9333ea", "#ec4899", "#fb923c"],
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#9333ea", "#ec4899", "#fb923c"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", duration: 0.6 }}
        className="relative"
      >
        <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="w-20 h-20 text-white" />
        </div>
        <motion.div
          className="absolute -top-2 -right-2 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-2xl">🎉</span>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Order Placed!
        </h1>
        <p className="text-gray-600 text-lg mb-2">
          Thank you for your purchase
        </p>
        <p className="text-sm text-gray-500">
          Order #CREO-{Math.floor(Math.random() * 100000)}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-3xl p-6 shadow-xl max-w-md w-full mb-6"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
            <Package className="w-6 h-6 text-purple-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold mb-1">What's next?</h3>
            <p className="text-sm text-gray-600 mb-3">
              Your order is being prepared by our amazing creators. We'll send
              you tracking information once your items ship.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <div className="w-1.5 h-1.5 bg-pink-500 rounded-full" />
                <span>Estimated delivery: 5-7 business days</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <div className="w-1.5 h-1.5 bg-pink-500 rounded-full" />
                <span>Order confirmation sent to your email</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="space-y-3 w-full max-w-md"
      >
        <button
          onClick={() => navigate("/app/profile")}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl py-4 font-semibold shadow-lg hover:shadow-xl transition-shadow"
        >
          View My Orders
        </button>
        <button
          onClick={() => navigate("/app")}
          className="w-full bg-white text-gray-700 rounded-2xl py-4 font-semibold shadow-sm hover:shadow-md transition-shadow flex items-center justify-center gap-2"
        >
          <Home className="w-5 h-5" />
          Back to Home
        </button>
      </motion.div>
    </div>
  );
}
