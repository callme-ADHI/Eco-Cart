import { motion } from "framer-motion";
import { Coffee, Cookie, Flame, LayoutGrid, Sparkles } from "lucide-react";

const categoryIcons = {
  All: LayoutGrid,
  Snacks: Cookie,
  Chaat: Sparkles,
  Beverages: Coffee,
  Specials: Flame,
};

export default function CategoryTabs({ categories, activeCategory, onSelect }) {
  return (
    <div className="sticky top-0 z-20 border-b border-[#1F7A3D]/10 bg-[#F7FAF7]/90 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="no-scrollbar flex items-center gap-1 overflow-x-auto py-2 sm:gap-3"
          role="tablist"
          aria-label="Menu categories"
        >
          {categories.map((cat) => {
            const Icon = categoryIcons[cat] || Cookie;
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelect(cat)}
                className={`relative flex shrink-0 cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#1F7A3D]"
                    : "text-[#5F6F65] hover:bg-white/70 hover:text-[#1A1A1A]"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{cat}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryUnderline"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute right-2 bottom-0 left-2 h-1 rounded-full bg-[#1F7A3D]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
