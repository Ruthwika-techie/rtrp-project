import { createBrowserRouter } from "react-router";
import Splash from "./pages/Splash";
import Onboarding from "./pages/Onboarding";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MainLayout from "./pages/MainLayout";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Reels from "./pages/Reels";
import Profile from "./pages/Profile";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import CustomizeProduct from "./pages/CustomizeProduct";
import UploadProduct from "./pages/UploadProduct";
import SellerDashboard from "./pages/SellerDashboard";
import Chat from "./pages/Chat";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Splash,
  },
  {
    path: "/onboarding",
    Component: Onboarding,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/app",
    Component: MainLayout,
    children: [
      { index: true, Component: Home },
      { path: "explore", Component: Explore },
      { path: "reels", Component: Reels },
      { path: "profile", Component: Profile },
    ],
  },
  {
    path: "/product/:id",
    Component: ProductDetail,
  },
  {
    path: "/cart",
    Component: Cart,
  },
  {
    path: "/checkout",
    Component: Checkout,
  },
  {
    path: "/success",
    Component: Success,
  },
  {
    path: "/customize/:id",
    Component: CustomizeProduct,
  },
  {
    path: "/upload",
    Component: UploadProduct,
  },
  {
    path: "/seller",
    Component: SellerDashboard,
  },
  {
    path: "/chat/:sellerId",
    Component: Chat,
  },
]);
