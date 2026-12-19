import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Leaf } from "lucide-react";

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onProceedToPay,
}) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-[#1A1A1A]/45 backdrop-blur-xs"
          />

          {/* Drawer sliding from right */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            aria-label="Shopping cart"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#1F7A3D]/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7FAF7] text-[#1F7A3D] ring-1 ring-[#1F7A3D]/15">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-[#1A1A1A]">
                    Your EcoCart Bag
                  </h2>
                  <p className="text-xs font-medium text-[#5F6F65]">
                    {totalCount} {totalCount === 1 ? "item" : "items"} • Zero plastic wrap
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#5F6F65] transition-colors hover:bg-[#F7FAF7] hover:text-[#1A1A1A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#F7FAF7] text-[#4CAF50]">
                    <Leaf className="h-8 w-8" />
                  </div>
                  <p className="font-display text-base font-bold text-[#1A1A1A]">
                    Your bag is empty
                  </p>
                  <p className="mt-1 max-w-xs text-sm text-[#5F6F65]">
                    Add crispy bajjis, pani puri, chaat, or hot masala chai from the menu to place an instant order.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        className="flex items-center gap-3 rounded-2xl border border-[#1F7A3D]/10 bg-[#F7FAF7] p-3"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-16 w-16 shrink-0 rounded-xl object-cover bg-white"
                        />

                        <div className="min-w-0 flex-1">
                          <h3 className="truncate font-display text-sm font-bold text-[#1A1A1A]">
                            {item.name}
                          </h3>
                          <p className="text-xs font-medium text-[#5F6F65]">
                            ₹{item.price} each
                          </p>

                          <div className="mt-2 flex items-center gap-2">
                            <div className="inline-flex items-center rounded-xl bg-white p-0.5 ring-1 ring-[#1F7A3D]/15">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, item.qty - 1)}
                                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#1F7A3D] hover:bg-[#F7FAF7]"
                                aria-label={`Decrease ${item.name}`}
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-6 text-center text-xs font-bold text-[#1A1A1A]">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, item.qty + 1)}
                                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#1F7A3D] hover:bg-[#F7FAF7]"
                                aria-label={`Increase ${item.name}`}
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemove(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="cursor-pointer rounded-lg p-1.5 text-[#5F6F65] transition-colors hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="font-display text-sm font-extrabold text-[#1F7A3D]">
                            ₹{item.price * item.qty}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#1F7A3D]/10 bg-white px-5 py-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#5F6F65]">
                    <span>Item Subtotal</span>
                    <span className="font-medium text-[#1A1A1A]">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[#5F6F65]">
                    <span>Eco Banana-Leaf Packaging</span>
                    <span className="font-semibold text-[#4CAF50]">FREE</span>
                  </div>
                  <div className="flex justify-between border-t border-dashed border-[#1F7A3D]/15 pt-2 text-base font-bold text-[#1A1A1A]">
                    <span>Total Payable</span>
                    <span className="font-display text-lg font-extrabold text-[#1F7A3D]">
                      ₹{subtotal}
                    </span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={onProceedToPay}
                  className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#1F7A3D] py-3.5 text-base font-semibold text-white shadow-lg shadow-[#1F7A3D]/25 transition-colors hover:bg-[#196331]"
                >
                  <span>Proceed to Pay • ₹{subtotal}</span>
                  <ArrowRight className="h-5 w-5" />
                </motion.button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
