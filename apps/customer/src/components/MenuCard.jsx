import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, ShoppingBag, Clock, Leaf } from "lucide-react";

export default function MenuCard({ item, index, onAddToCart }) {
  const [qty, setQty] = useState(1);
  const [imgError, setImgError] = useState(false);
  const buttonRef = useRef(null);

  const handleAdd = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    onAddToCart(item, qty, rect);
    setQty(1);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
      whileHover={{ y: -5 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#1F7A3D]/10 bg-white shadow-sm transition-shadow hover:shadow-xl hover:shadow-[#1F7A3D]/10"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7FAF7]">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.name}
            decoding="async"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F7FAF7] to-[#A8D5A2]/30 text-[#1F7A3D]">
            <Leaf className="h-10 w-10" />
            <span className="text-xs font-semibold">{item.name}</span>
          </div>
        )}

        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1F7A3D] shadow-xs backdrop-blur-xs">
            {item.badge}
          </span>
        </div>

        <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-[#1A1A1A]/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
          <Clock className="h-3 w-3 text-[#A8D5A2]" />
          <span>{item.prepTime}</span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-semibold tracking-wider text-[#4CAF50] uppercase">
              {item.category}
            </span>
            <h3 className="font-display mt-0.5 text-lg font-bold text-[#1A1A1A]">
              {item.name}
            </h3>
          </div>
          <span className="font-display shrink-0 rounded-xl bg-[#F7FAF7] px-3 py-1 text-lg font-extrabold text-[#1F7A3D] ring-1 ring-[#1F7A3D]/15">
            ₹{item.price}
          </span>
        </div>

        {item.desc && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5F6F65]">
            {item.desc}
          </p>
        )}

        {/* Controls */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div className="flex items-center rounded-2xl border border-[#1F7A3D]/15 bg-[#F7FAF7] p-1">
            <motion.button
              whileTap={{ scale: 0.88 }}
              type="button"
              aria-label={`Decrease quantity of ${item.name}`}
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl text-[#1F7A3D] transition-colors hover:bg-white"
            >
              <Minus className="h-4 w-4" />
            </motion.button>
            <span className="w-7 text-center text-sm font-bold text-[#1A1A1A]">
              {qty}
            </span>
            <motion.button
              whileTap={{ scale: 0.88 }}
              type="button"
              aria-label={`Increase quantity of ${item.name}`}
              onClick={() => setQty((q) => Math.min(20, q + 1))}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl text-[#1F7A3D] transition-colors hover:bg-white"
            >
              <Plus className="h-4 w-4" />
            </motion.button>
          </div>

          <motion.button
            ref={buttonRef}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={handleAdd}
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#1F7A3D] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#1F7A3D]/20 transition-colors hover:bg-[#196331]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Add • ₹{item.price * qty}</span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
