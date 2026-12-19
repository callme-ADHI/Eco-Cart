import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Sparkles } from "lucide-react";
import { categories, menuItems } from "./data/menuData";
import Hero from "./components/Hero";
import CategoryTabs from "./components/CategoryTabs";
import MenuCard from "./components/MenuCard";
import CartDrawer from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import Footer from "./components/Footer";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [flyingItems, setFlyingItems] = useState([]);
  const [cartBounce, setCartBounce] = useState(false);
  const cartButtonRef = useRef(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return menuItems;
    return menuItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const totalCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const totalAmount = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const handleAddToCart = (item, qty, sourceRect) => {
    // Trigger fly-to-cart micro-animation
    const targetRect = cartButtonRef.current?.getBoundingClientRect();
    if (sourceRect && targetRect) {
      const flyId = `${item.id}-${Date.now()}-${Math.random()}`;
      setFlyingItems((prev) => [
        ...prev,
        {
          id: flyId,
          image: item.image,
          startX: sourceRect.left + sourceRect.width / 2 - 20,
          startY: sourceRect.top + sourceRect.height / 2 - 20,
          endX: targetRect.left + targetRect.width / 2 - 20,
          endY: targetRect.top + targetRect.height / 2 - 20,
        },
      ]);
      setTimeout(() => {
        setFlyingItems((prev) => prev.filter((f) => f.id !== flyId));
        setCartBounce(true);
        setTimeout(() => setCartBounce(false), 320);
      }, 520);
    }

    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...prev, { ...item, qty }];
    });
  };

  const handleUpdateQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: nextQty } : i))
    );
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const handleProceedToPay = () => {
    setIsDrawerOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderComplete = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-[#F7FAF7] text-[#1A1A1A]">
      <Hero />

      <main id="menu-section">
        <CategoryTabs
          categories={categories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />

        <section className="mx-auto max-w-6xl px-4 pt-8 pb-10 sm:px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#1F7A3D] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#4CAF50]" />
                <span>Made Fresh to Order</span>
              </div>
              <h2 className="font-display mt-1 text-2xl font-extrabold text-[#1A1A1A] sm:text-3xl">
                {activeCategory === "All" ? "Full Cart Menu" : `${activeCategory} Menu`}
              </h2>
            </div>
            <p className="text-sm font-medium text-[#5F6F65]">
              Showing {filteredItems.length}{" "}
              {filteredItems.length === 1 ? "dish" : "dishes"}
            </p>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  index={idx}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </section>
      </main>

      <Footer />

      {/* Flying item micro-animation particles */}
      <AnimatePresence>
        {flyingItems.map((fly) => (
          <motion.div
            key={fly.id}
            initial={{
              x: fly.startX,
              y: fly.startY,
              scale: 1,
              opacity: 1,
            }}
            animate={{
              x: fly.endX,
              y: fly.endY,
              scale: 0.35,
              opacity: 0.9,
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{
              duration: 0.52,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none fixed top-0 left-0 z-50 h-11 w-11 overflow-hidden rounded-full border-2 border-[#1F7A3D] bg-white shadow-lg"
          >
            <img
              src={fly.image}
              alt=""
              className="h-full w-full object-cover"
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Floating Cart Button (bottom right) */}
      <motion.button
        ref={cartButtonRef}
        type="button"
        onClick={() => setIsDrawerOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        animate={cartBounce ? { scale: [1, 1.2, 0.95, 1] } : { scale: 1 }}
        transition={{ duration: 0.3 }}
        aria-label="Open cart drawer"
        className="fixed right-5 bottom-5 z-30 flex cursor-pointer items-center gap-3 rounded-full bg-[#1F7A3D] px-5 py-3.5 text-white shadow-xl shadow-[#1F7A3D]/35 ring-4 ring-white transition-colors hover:bg-[#196331]"
      >
        <div className="relative">
          <ShoppingBag className="h-5 w-5" />
          {totalCount > 0 && (
            <motion.span
              key={totalCount}
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              className="absolute -top-2.5 -right-2.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#4CAF50] px-1 text-[11px] font-extrabold text-white ring-2 ring-[#1F7A3D]"
            >
              {totalCount}
            </motion.span>
          )}
        </div>
        <div className="text-left leading-tight">
          <p className="text-xs font-medium text-[#A8D5A2]">
            {totalCount === 0 ? "Cart Empty" : `${totalCount} in Cart`}
          </p>
          <p className="font-display text-sm font-bold">
            {totalCount === 0 ? "View Bag" : `₹${totalAmount}`}
          </p>
        </div>
      </motion.button>

      <CartDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onProceedToPay={handleProceedToPay}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cart}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderComplete={handleOrderComplete}
      />
    </div>
  );
}
