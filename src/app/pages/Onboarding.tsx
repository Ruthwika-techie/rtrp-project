import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, Sparkles, ShoppingBag, Palette, Video } from "lucide-react";

const slides = [
  {
    icon: ShoppingBag,
    title: "Discover Unique Creations",
    description: "Browse fashion, art, and handmade crafts from talented creators worldwide",
    gradient: "from-purple-500 to-pink-500",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"
  },
  {
    icon: Video,
    title: "Watch Creative Reels",
    description: "Get inspired by short videos showcasing styles, DIY tutorials, and behind-the-scenes",
    gradient: "from-pink-500 to-orange-400",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800"
  },
  {
    icon: Palette,
    title: "Customize Your Style",
    description: "Personalize products with our design studio - add text, colors, and your own artwork",
    gradient: "from-orange-400 to-yellow-400",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800"
  },
  {
    icon: Sparkles,
    title: "Become a Creator",
    description: "Share your creations, build your brand, and connect with a community that loves unique",
    gradient: "from-yellow-400 to-pink-500",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800"
  }
];

export default function Onboarding() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate("/login");
    }
  };

  const handleSkip = () => {
    navigate("/login");
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${slide.gradient} transition-all duration-700`}>
      <div className="min-h-screen flex flex-col p-6">
        {/* Skip button */}
        <div className="flex justify-end">
          <button
            onClick={handleSkip}
            className="text-white/80 hover:text-white text-sm font-medium"
          >
            Skip
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center pb-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              {/* Image */}
              <motion.div
                className="mb-8 relative"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-72 h-72 mx-auto rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl">
                  <Icon className="w-8 h-8 text-pink-500" />
                </div>
              </motion.div>

              {/* Text */}
              <motion.h2
                className="text-4xl font-bold text-white mb-4 px-4"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {slide.title}
              </motion.h2>

              <motion.p
                className="text-white/90 text-lg px-8 max-w-md mx-auto"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {slide.description}
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom section */}
        <div className="space-y-6">
          {/* Dots */}
          <div className="flex justify-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide ? "w-8 bg-white" : "w-2 bg-white/40"
                }`}
              />
            ))}
          </div>

          {/* Next button */}
          <button
            onClick={handleNext}
            className="w-full bg-white text-gray-900 rounded-full py-4 flex items-center justify-center gap-2 font-semibold shadow-xl hover:shadow-2xl transition-shadow"
          >
            {currentSlide === slides.length - 1 ? "Get Started" : "Next"}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
