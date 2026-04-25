import { createContext, useContext, useState, ReactNode } from "react";

interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  category: "fashion" | "art" | "craft";
  creator: string;
  creatorAvatar: string;
  description: string;
  images?: string[];
  video?: string;
  likes?: number;
  customizable?: boolean;
}

interface CartItem extends Product {
  quantity: number;
  customization?: {
    color?: string;
    text?: string;
    design?: string;
  };
}

interface AppContextType {
  cart: CartItem[];
  addToCart: (product: Product, customization?: any) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  savedItems: string[];
  toggleSave: (id: string) => void;
  uploadedProducts: Product[];
  addProduct: (product: Product) => void;
  showChatbot: boolean;
  setShowChatbot: (show: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [savedItems, setSavedItems] = useState<string[]>([]);
  const [uploadedProducts, setUploadedProducts] = useState<Product[]>([]);
  const [showChatbot, setShowChatbot] = useState(false);

  const addToCart = (product: Product, customization?: any) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, customization }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleSave = (id: string) => {
    setSavedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const addProduct = (product: Product) => {
    setUploadedProducts((prev) => [product, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        savedItems,
        toggleSave,
        uploadedProducts,
        addProduct,
        showChatbot,
        setShowChatbot,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}
