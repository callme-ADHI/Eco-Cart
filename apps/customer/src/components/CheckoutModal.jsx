import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Leaf,
  Loader2,
  Printer,
  QrCode,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import { vendorInfo } from "../data/menuData";

function LeafConfettiCelebration() {
  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, idx) => ({
        id: idx,
        left: `${(idx * 4.1 + (idx % 3) * 2) % 96}%`,
        delay: (idx % 6) * 0.14,
        duration: 2.6 + (idx % 4) * 0.55,
        isLeaf: idx % 2 === 0,
        color: ["#1F7A3D", "#4CAF50", "#A8D5A2", "#F59E0B"][idx % 4],
        drift: (idx % 2 === 0 ? 1 : -1) * (18 + (idx % 5) * 8),
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -30, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: 540,
            x: p.drift,
            opacity: [0, 1, 1, 0],
            rotate: p.isLeaf ? 220 : 360,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            repeatDelay: 0.6,
            ease: "easeOut",
          }}
          style={{ left: p.left }}
          className="absolute top-0"
        >
          {p.isLeaf ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill={p.color}>
              <path d="M19 3C11 3 5 9 5 17c0 1.5.3 2.8.8 4 1.6-2 4.1-4.5 7.4-7-2 2.9-3.4 5.1-4.2 7.2 1.1.2 2.2.3 3.4.3 6.5 0 11.6-5.2 11.6-16.5V3h-5z" />
            </svg>
          ) : (
            <span
              className="block h-2.5 w-2.5 rounded-sm"
              style={{ backgroundColor: p.color }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}

const upiApps = ["GPay", "PhonePe", "Paytm", "BHIM UPI"];

export default function CheckoutModal({ isOpen, items, onClose, onOrderComplete }) {
  const [step, setStep] = useState("review"); // "review" | "processing" | "success"
  const [selectedUpi, setSelectedUpi] = useState("GPay");
  const [orderSnapshot, setOrderSnapshot] = useState(null);

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  useEffect(() => {
    if (isOpen) {
      setStep("review");
    }
  }, [isOpen]);

  const handlePayNow = () => {
    const orderNum = `EC-${Math.floor(1000 + Math.random() * 9000)}`;
    const snapshot = {
      orderNumber: orderNum,
      items: items.map((i) => ({ ...i })),
      total,
      upiApp: selectedUpi,
      placedAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      placedDate: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };
    setOrderSnapshot(snapshot);
    setStep("processing");

    setTimeout(() => {
      setStep("success");
      onOrderComplete();
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/55 p-4 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 18 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl"
        >
          {step === "success" && <LeafConfettiCelebration />}

          {/* Close button (hidden during processing) */}
          {step !== "processing" && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close checkout"
              className="absolute top-4 right-4 z-30 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-[#F7FAF7] text-[#5F6F65] transition-colors hover:text-[#1A1A1A]"
            >
              <X className="h-5 w-5" />
            </button>
          )}

          {/* STEP 1: REVIEW & UPI MOCKUP */}
          {step === "review" && (
            <div>
              <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1F7A3D] text-white">
                  <QrCode className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-[#1A1A1A]">
                    Quick UPI Checkout
                  </h2>
                  <p className="text-xs font-medium text-[#5F6F65]">
                    {vendorInfo.vendorName} • Cart #{vendorInfo.cartId}
                  </p>
                </div>
              </div>

              {/* Order summary */}
              <div className="rounded-2xl border border-[#1F7A3D]/12 bg-[#F7FAF7] p-4">
                <p className="mb-2 text-xs font-semibold tracking-wider text-[#5F6F65] uppercase">
                  Order Summary
                </p>
                <ul className="space-y-1.5 text-sm">
                  {items.map((item) => (
                    <li key={item.id} className="flex justify-between">
                      <span className="text-[#1A1A1A]">
                        {item.name} ×{" "}
                        <strong className="text-[#1F7A3D]">{item.qty}</strong>
                      </span>
                      <span className="font-semibold text-[#1A1A1A]">
                        ₹{item.price * item.qty}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex items-center justify-between border-t border-dashed border-[#1F7A3D]/20 pt-2.5">
                  <span className="font-semibold text-[#1A1A1A]">Total Amount</span>
                  <span className="font-display text-xl font-extrabold text-[#1F7A3D]">
                    ₹{total}
                  </span>
                </div>
              </div>

              {/* Simulated UPI QR Mockup */}
              <div className="mt-4 rounded-2xl border border-[#1F7A3D]/15 bg-white p-4 text-center shadow-xs">
                <div className="mx-auto mb-3 flex h-36 w-36 items-center justify-center rounded-2xl border-2 border-dashed border-[#1F7A3D]/30 bg-[#F7FAF7] p-3">
                  {/* Clean crisp simulated QR matrix SVG */}
                  <svg viewBox="0 0 100 100" className="h-full w-full text-[#1A1A1A]">
                    <rect x="6" y="6" width="26" height="26" rx="4" fill="none" stroke="#1F7A3D" strokeWidth="5" />
                    <rect x="13" y="13" width="12" height="12" rx="2" fill="#1F7A3D" />
                    <rect x="68" y="6" width="26" height="26" rx="4" fill="none" stroke="#1F7A3D" strokeWidth="5" />
                    <rect x="75" y="13" width="12" height="12" rx="2" fill="#1F7A3D" />
                    <rect x="6" y="68" width="26" height="26" rx="4" fill="none" stroke="#1F7A3D" strokeWidth="5" />
                    <rect x="13" y="75" width="12" height="12" rx="2" fill="#1F7A3D" />
                    <rect x="42" y="10" width="6" height="6" fill="currentColor" />
                    <rect x="52" y="14" width="8" height="6" fill="currentColor" />
                    <rect x="40" y="24" width="10" height="6" fill="currentColor" />
                    <rect x="10" y="42" width="12" height="6" fill="currentColor" />
                    <rect x="28" y="40" width="8" height="14" fill="currentColor" />
                    <rect x="42" y="42" width="16" height="16" rx="3" fill="#4CAF50" />
                    <rect x="64" y="40" width="10" height="8" fill="currentColor" />
                    <rect x="80" y="42" width="12" height="10" fill="currentColor" />
                    <rect x="10" y="54" width="14" height="6" fill="currentColor" />
                    <rect x="42" y="64" width="8" height="10" fill="currentColor" />
                    <rect x="56" y="68" width="14" height="8" fill="currentColor" />
                    <rect x="74" y="64" width="18" height="8" fill="currentColor" />
                    <rect x="44" y="80" width="12" height="12" fill="currentColor" />
                    <rect x="64" y="82" width="10" height="10" fill="currentColor" />
                    <rect x="80" y="78" width="12" height="14" fill="currentColor" />
                  </svg>
                </div>

                <p className="text-xs font-semibold text-[#1A1A1A]">
                  UPI ID: <span className="text-[#1F7A3D]">{vendorInfo.upiId}</span>
                </p>
                <p className="mt-0.5 text-[11px] text-[#5F6F65]">
                  Simulated QR / one-tap UPI payment (no real charge)
                </p>

                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {upiApps.map((app) => (
                    <button
                      key={app}
                      type="button"
                      onClick={() => setSelectedUpi(app)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                        selectedUpi === app
                          ? "bg-[#1F7A3D] text-white shadow-xs"
                          : "bg-[#F7FAF7] text-[#5F6F65] ring-1 ring-[#1F7A3D]/15 hover:text-[#1A1A1A]"
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      {app}
                    </button>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={handlePayNow}
                className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#1F7A3D] py-3.5 text-base font-semibold text-white shadow-lg shadow-[#1F7A3D]/25 hover:bg-[#196331]"
              >
                <ShieldCheck className="h-5 w-5" />
                <span>Simulate {selectedUpi} Payment • ₹{total}</span>
              </motion.button>
            </div>
          )}

          {/* STEP 2: 2-SECOND FAKE PROCESSING */}
          {step === "processing" && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="relative mb-5 flex h-20 w-20 items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-4 border-[#A8D5A2]/40 border-t-[#1F7A3D]"
                />
                <Leaf className="h-8 w-8 text-[#1F7A3D]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#1A1A1A]">
                Verifying {selectedUpi} Payment...
              </h3>
              <p className="mt-1.5 text-sm text-[#5F6F65]">
                Confirming ₹{total} with {vendorInfo.vendorName}
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#F7FAF7] px-3.5 py-1.5 text-xs font-medium text-[#1F7A3D]">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Sending ticket to Cart #{vendorInfo.cartId}</span>
              </div>
            </div>
          )}

          {/* STEP 3: SUCCESS + PRINTABLE ORDER SLIP */}
          {step === "success" && orderSnapshot && (
            <div className="relative z-10 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-[#4CAF50]/15 text-[#1F7A3D]"
              >
                <CheckCircle2 className="h-10 w-10 text-[#1F7A3D]" />
              </motion.div>

              <h2 className="font-display text-2xl font-extrabold text-[#1A1A1A]">
                Order placed!
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#1F7A3D]">
                Show this screen to the vendor
              </p>

              {/* Printable-look Order Slip */}
              <motion.div
                id="printable-order-slip"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="relative mt-5 overflow-hidden rounded-2xl border-2 border-dashed border-[#1F7A3D]/30 bg-[#F7FAF7] p-5 text-left shadow-sm"
              >
                <div className="flex items-center justify-between border-b border-dashed border-[#1F7A3D]/25 pb-3">
                  <div>
                    <p className="text-[11px] font-bold tracking-widest text-[#5F6F65] uppercase">
                      EcoCart Order Slip
                    </p>
                    <p className="font-display text-2xl font-extrabold tracking-tight text-[#1F7A3D]">
                      {orderSnapshot.orderNumber}
                    </p>
                  </div>
                  <span className="rounded-xl bg-[#1F7A3D] px-3 py-1 text-xs font-bold tracking-wider text-white uppercase">
                    PAID • {orderSnapshot.upiApp}
                  </span>
                </div>

                <div className="my-3 flex flex-wrap justify-between gap-2 text-xs text-[#5F6F65]">
                  <span>
                    <strong className="text-[#1A1A1A]">{vendorInfo.vendorName}</strong> (#
                    {vendorInfo.cartId})
                  </span>
                  <span>
                    {orderSnapshot.placedDate} • {orderSnapshot.placedAt}
                  </span>
                </div>

                <div className="space-y-1.5 border-y border-dashed border-[#1F7A3D]/25 py-3 text-sm">
                  {orderSnapshot.items.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span className="font-medium text-[#1A1A1A]">
                        {item.qty} × {item.name}
                      </span>
                      <span className="font-bold text-[#1A1A1A]">
                        ₹{item.price * item.qty}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#5F6F65]">
                    Total Paid (Incl. Eco Wrap)
                  </span>
                  <span className="font-display text-xl font-extrabold text-[#1F7A3D]">
                    ₹{orderSnapshot.total}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-white/80 py-1.5 text-[11px] font-medium text-[#1F7A3D]">
                  <Leaf className="h-3.5 w-3.5 text-[#4CAF50]" />
                  <span>Cooked on clean-air cart • 0g single-use plastic</span>
                </div>
              </motion.div>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#1F7A3D]/20 bg-white px-4 py-3 text-sm font-semibold text-[#1F7A3D] transition-colors hover:bg-[#F7FAF7]"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print / Save Slip</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#1F7A3D] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-[#1F7A3D]/20 transition-colors hover:bg-[#196331]"
                >
                  <span>Back to Menu</span>
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
