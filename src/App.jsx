import React, { useState, useEffect, lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

// Components
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import GlobalSearchModal from "./components/GlobalSearchModal.jsx";
import MobileBottomNav from "./components/MobileBottomNav.jsx";
import SplashScreen from "./pages/SplashScreen.jsx";

// Context
import { CartProvider } from "./contexts/CartContext.jsx";
import { ThemeProvider } from "./contexts/ThemeContext.jsx";
import { AppDataProvider } from "./contexts/AppDataContext.jsx";

// Lazy-loaded Pages for smaller initial bundle
const Home = lazy(() => import("./pages/home"));
const Events = lazy(() => import("./pages/events"));
const Fans = lazy(() => import("./pages/fans"));
const Members = lazy(() => import("./pages/members.jsx"));
const MemberDetail = lazy(() => import("./pages/member-detail"));
const Showcase = lazy(() => import("./pages/showcase"));
const Shop = lazy(() => import("./pages/shop"));
const ProductDetail = lazy(() => import("./pages/product-detail"));
const Tickets = lazy(() => import("./pages/tickets"));
const TicketDetail = lazy(() => import("./pages/ticket-detail"));
const Auth = lazy(() => import("./pages/auth"));
const About = lazy(() => import("./pages/about"));
const Theater = lazy(() => import("./pages/theater"));
const Shows = lazy(() => import("./pages/shows"));
const NotFound = lazy(() => import("./pages/not-found"));
const Legal = lazy(() => import("./pages/legal"));
const Checkout = lazy(() => import("./pages/checkout"));
const OrderPayment = lazy(() => import("./pages/order-payment"));
const OrderShipping = lazy(() => import("./pages/order-shipping"));
const Orders = lazy(() => import("./pages/orders"));
const MyTickets = lazy(() => import("./pages/my-tickets"));
const Wishlist = lazy(() => import("./pages/wishlist"));
const Invoice = lazy(() => import("./pages/invoice"));
const Profile = lazy(() => import("./pages/profile"));
const LightstickController = lazy(() => import("./pages/lightstick-controller"));
const PhotocardBinder = lazy(() => import("./pages/photocard-binder"));
const FanChant = lazy(() => import("./pages/fanchant"));
const MeetGreet = lazy(() => import("./pages/meet-greet"));
const Notifications = lazy(() => import("./pages/notifications"));
const HelpCenter = lazy(() => import("./pages/help-center"));

const RouteFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-8 h-8 rounded-full border-2 border-amber-500 border-t-transparent animate-spin" />
  </div>
);

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.18, ease: "easeIn" } },
};

const PageWrapper = ({ children }) => (
  <motion.div
    initial="initial"
    animate="animate"
    exit="exit"
    variants={pageVariants}
    className="w-full flex-1"
  >
    {children}
  </motion.div>
);

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <Suspense fallback={<RouteFallback />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="/events" element={<PageWrapper><Events /></PageWrapper>} />
          <Route path="/fans" element={<PageWrapper><Fans /></PageWrapper>} />
          <Route path="/members" element={<PageWrapper><Members /></PageWrapper>} />
          <Route path="/members/:id" element={<PageWrapper><MemberDetail /></PageWrapper>} />
          <Route path="/showcase" element={<PageWrapper><Showcase /></PageWrapper>} />
          <Route path="/shop" element={<PageWrapper><Shop /></PageWrapper>} />
          <Route path="/shop/:id" element={<PageWrapper><ProductDetail /></PageWrapper>} />
          <Route path="/checkout" element={<PageWrapper><Checkout /></PageWrapper>} />
          <Route path="/order-payment" element={<PageWrapper><OrderPayment /></PageWrapper>} />
          <Route path="/order-payment/:orderId" element={<PageWrapper><OrderPayment /></PageWrapper>} />
          <Route path="/order-shipping" element={<PageWrapper><OrderShipping /></PageWrapper>} />
          <Route path="/order-shipping/:orderId" element={<PageWrapper><OrderShipping /></PageWrapper>} />
          <Route path="/orders" element={<PageWrapper><Orders /></PageWrapper>} />
          <Route path="/my-tickets" element={<PageWrapper><MyTickets /></PageWrapper>} />
          <Route path="/wishlist" element={<PageWrapper><Wishlist /></PageWrapper>} />
          <Route path="/invoice" element={<PageWrapper><Invoice /></PageWrapper>} />
          <Route path="/invoice/:orderId" element={<PageWrapper><Invoice /></PageWrapper>} />
          <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
          <Route path="/lightstick" element={<PageWrapper><LightstickController /></PageWrapper>} />
          <Route path="/binder" element={<PageWrapper><PhotocardBinder /></PageWrapper>} />
          <Route path="/fanchant" element={<PageWrapper><FanChant /></PageWrapper>} />
          <Route path="/meet-greet" element={<PageWrapper><MeetGreet /></PageWrapper>} />
          <Route path="/notifications" element={<PageWrapper><Notifications /></PageWrapper>} />
          <Route path="/help" element={<PageWrapper><HelpCenter /></PageWrapper>} />
          <Route path="/tickets" element={<PageWrapper><Tickets /></PageWrapper>} />
          <Route path="/tickets/:id" element={<PageWrapper><TicketDetail /></PageWrapper>} />
          <Route path="/login" element={<PageWrapper><Auth /></PageWrapper>} />
          <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
          <Route path="/theater" element={<PageWrapper><Theater /></PageWrapper>} />
          <Route path="/shows" element={<PageWrapper><Shows /></PageWrapper>} />
          <Route path="/legal" element={<PageWrapper><Legal /></PageWrapper>} />
          <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}

function AppLayout() {
  const location = useLocation();
  const isAuthPage = location.pathname === "/login";
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div
      className={`flex flex-col min-h-screen bg-[#FAF8F3] dark:bg-[#0B0B10] text-zinc-900 dark:text-zinc-100 transition-colors duration-300 ${
        !isAuthPage ? "pb-16 lg:pb-0" : ""
      }`}
    >
      {!isAuthPage && <Header onOpenSearch={() => setIsSearchOpen(true)} />}

      <main className="flex-1 w-full">
        <AnimatedRoutes />
      </main>

      {!isAuthPage && <Footer />}
      {!isAuthPage && <MobileBottomNav />}

      <CartDrawer />
      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(() => {
    try {
      return !sessionStorage.getItem("h5_intro_seen");
    } catch {
      return false;
    }
  });

  const handleSplashComplete = () => {
    try {
      sessionStorage.setItem("h5_intro_seen", "1");
    } catch {
      // ignore storage errors
    }
    setLoading(false);
  };

  return (
    <ThemeProvider>
      <Router>
        <AppDataProvider>
          <CartProvider>
            <AnimatePresence mode="wait">
              {loading ? (
                <SplashScreen key="splash" onComplete={handleSplashComplete} />
              ) : (
                <AppLayout key="main" />
              )}
            </AnimatePresence>
          </CartProvider>
        </AppDataProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;
