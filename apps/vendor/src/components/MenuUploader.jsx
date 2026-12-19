import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  CheckCircle2,
  ImagePlus,
  IndianRupee,
  Minus,
  Plus,
  Trash2,
  Upload,
  Utensils,
} from "lucide-react";

const CATEGORIES = ["Snacks", "Chaat", "Beverages", "Specials"];

const PRESET_SNACK_PICS = [
  { label: "Bajji", src: "./bajji.svg" },
  { label: "Pani Puri", src: "./pani-puri.svg" },
  { label: "Vada Pav", src: "./food4.jpg" },
  { label: "Bhel Puri", src: "./bhel-puri.svg" },
  { label: "Pav Bhaji", src: "./pav-bhaji.svg" },
  { label: "Chai", src: "./food7.jpg" },
];

export default function MenuUploader({ items, onAddItem, onUpdateItem, onDeleteItem }) {
  const fileInputRef = useRef(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Snacks");
  const [desc, setDesc] = useState("");
  const [imagePreview, setImagePreview] = useState("./bajji.svg");
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [error, setError] = useState("");
  const [postedToast, setPostedToast] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImagePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const parsedPrice = Number(price);

    if (!trimmedName) {
      setError("Please enter the food item name (e.g. Mirchi Bajji).");
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setError("Please enter a valid price amount in ₹.");
      return;
    }

    setError("");
    onAddItem({
      id: `dish-${Date.now()}`,
      name: trimmedName,
      price: Math.round(parsedPrice),
      category,
      image: imagePreview || "./bajji.svg",
      desc:
        desc.trim() ||
        `Freshly prepared ${trimmedName} served hot on EcoCart clean-air cooktop.`,
      available: true,
      postedAt: `Just now • ${new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })}`,
    });

    setName("");
    setPrice("");
    setDesc("");
    setUploadedFileName("");
    setPostedToast(true);
    setTimeout(() => setPostedToast(false), 2400);
  };

  return (
    <section
      aria-label="Upload food and manage cart menu"
      className="rounded-3xl border-2 border-[#1F7A3D]/20 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1F7A3D] text-white shadow-xs">
            <Camera className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-[#1A1A1A] sm:text-2xl">
              Post Today&apos;s Food &amp; Prices
            </h2>
            <p className="text-sm font-semibold text-[#3B4A41]">
              Upload a photo of what you cooked, enter the amount (₹), and post to your menu
            </p>
          </div>
        </div>

        <AnimatePresence>
          {postedToast && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#E8F5E9] px-4 py-2 text-sm font-extrabold text-[#1F7A3D] ring-1 ring-[#1F7A3D]/25"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Food posted to cart menu!</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Upload Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-3xl border-2 border-[#1F7A3D]/15 bg-[#F7FAF7] p-5 lg:col-span-5"
        >
          {/* Photo Upload Dropzone */}
          <div>
            <label className="mb-1.5 block text-xs font-extrabold tracking-wider text-[#1A1A1A] uppercase">
              1. Upload Food Photo
            </label>
            <div className="flex items-center gap-4">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-[#1F7A3D]/25 bg-white shadow-xs">
                <img
                  src={imagePreview}
                  alt="Food preview"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex-1">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="vendor-food-photo-input"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#1F7A3D] bg-white px-4 py-3 text-sm font-extrabold text-[#1F7A3D] transition-colors hover:bg-[#E8F5E9]"
                >
                  <ImagePlus className="h-5 w-5" />
                  <span>
                    {uploadedFileName ? "Change Photo" : "Upload / Take Pic"}
                  </span>
                </button>
                {uploadedFileName && (
                  <p className="mt-1 truncate text-xs font-semibold text-[#1F7A3D]">
                    Selected: {uploadedFileName}
                  </p>
                )}
              </div>
            </div>

            {/* Quick preset snack photo thumbnails */}
            <div className="mt-3">
              <p className="mb-1.5 text-[11px] font-bold text-[#3B4A41]">
                Or tap a quick snack pic:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_SNACK_PICS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setImagePreview(preset.src);
                      setUploadedFileName("");
                    }}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-bold transition-all ${
                      imagePreview === preset.src
                        ? "border-[#1F7A3D] bg-[#1F7A3D] text-white"
                        : "border-[#1F7A3D]/20 bg-white text-[#1A1A1A] hover:bg-[#E8F5E9]"
                    }`}
                  >
                    <img
                      src={preset.src}
                      alt=""
                      className="h-4 w-4 rounded-full object-cover"
                    />
                    <span>{preset.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Food Name */}
          <div>
            <label
              htmlFor="vendor-food-name"
              className="mb-1.5 block text-xs font-extrabold tracking-wider text-[#1A1A1A] uppercase"
            >
              2. Food Name
            </label>
            <input
              id="vendor-food-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Mirchi Bajji, Pani Puri, Bhel Puri"
              className="min-h-12 w-full rounded-2xl border-2 border-[#1F7A3D]/20 bg-white px-4 text-base font-bold text-[#1A1A1A] placeholder:font-medium placeholder:text-[#5F6F65] focus:border-[#1F7A3D] focus:outline-none"
            />
          </div>

          {/* Amount / Price + Category */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="vendor-food-price"
                className="mb-1.5 block text-xs font-extrabold tracking-wider text-[#1A1A1A] uppercase"
              >
                3. Amount (₹)
              </label>
              <div className="relative">
                <IndianRupee className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#1F7A3D]" />
                <input
                  id="vendor-food-price"
                  type="number"
                  min="1"
                  max="2000"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="35"
                  className="min-h-12 w-full rounded-2xl border-2 border-[#1F7A3D]/20 bg-white pr-4 pl-9 text-base font-extrabold text-[#1A1A1A] placeholder:font-medium placeholder:text-[#5F6F65] focus:border-[#1F7A3D] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-xs font-extrabold tracking-wider text-[#1A1A1A] uppercase">
                4. Category
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`min-h-10 cursor-pointer rounded-xl px-2 text-xs font-extrabold transition-colors ${
                      category === cat
                        ? "bg-[#1F7A3D] text-white"
                        : "border border-[#1F7A3D]/20 bg-white text-[#1A1A1A] hover:bg-[#E8F5E9]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Short Description */}
          <div>
            <label
              htmlFor="vendor-food-desc"
              className="mb-1.5 block text-xs font-extrabold tracking-wider text-[#1A1A1A] uppercase"
            >
              5. Short Note (Optional)
            </label>
            <input
              id="vendor-food-desc"
              type="text"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="e.g. Served hot with spicy green chutney"
              className="min-h-11 w-full rounded-2xl border-2 border-[#1F7A3D]/20 bg-white px-4 text-sm font-semibold text-[#1A1A1A] placeholder:font-medium placeholder:text-[#5F6F65] focus:border-[#1F7A3D] focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-700 ring-1 ring-red-200">
              {error}
            </p>
          )}

          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#1F7A3D] px-5 py-3 text-base font-extrabold text-white shadow-md shadow-[#1F7A3D]/25 transition-colors hover:bg-[#196331]"
          >
            <Upload className="h-5 w-5" />
            <span>Post Dish to Menu</span>
          </motion.button>
        </form>

        {/* Active Posted Menu List */}
        <div className="flex flex-col lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="inline-flex items-center gap-2 font-display text-base font-extrabold text-[#1A1A1A]">
              <Utensils className="h-4 w-4 text-[#1F7A3D]" />
              <span>Your Active Cart Menu ({items.length} dishes)</span>
            </h3>
            <span className="text-xs font-bold text-[#1F7A3D]">
              {items.filter((i) => i.available).length} available now
            </span>
          </div>

          <div className="max-h-[470px] space-y-3 overflow-y-auto pr-1">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  className={`flex flex-col justify-between gap-3 rounded-2xl border-2 p-3.5 sm:flex-row sm:items-center ${
                    item.available
                      ? "border-[#1F7A3D]/20 bg-white"
                      : "border-slate-200 bg-slate-50 opacity-80"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 shrink-0 rounded-2xl border border-[#1F7A3D]/15 object-cover"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-display text-base font-extrabold text-[#1A1A1A]">
                          {item.name}
                        </h4>
                        <span className="rounded-lg bg-[#E8F5E9] px-2 py-0.5 text-[11px] font-bold text-[#1F7A3D]">
                          {item.category}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs font-semibold text-[#3B4A41]">
                        {item.desc}
                      </p>
                      <p className="mt-0.5 text-[11px] font-bold text-[#5F6F65]">
                        Posted: {item.postedAt}
                      </p>
                    </div>
                  </div>

                  {/* Tactile Amount +/- and Stock Toggle */}
                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <div className="inline-flex items-center rounded-xl border-2 border-[#1F7A3D]/20 bg-[#F7FAF7] p-1">
                      <button
                        type="button"
                        aria-label={`Decrease price of ${item.name}`}
                        onClick={() =>
                          onUpdateItem(item.id, {
                            price: Math.max(5, item.price - 5),
                          })
                        }
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white text-[#1F7A3D] shadow-2xs"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-14 text-center font-display text-base font-extrabold text-[#1F7A3D]">
                        ₹{item.price}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase price of ${item.name}`}
                        onClick={() =>
                          onUpdateItem(item.id, { price: item.price + 5 })
                        }
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white text-[#1F7A3D] shadow-2xs"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onUpdateItem(item.id, { available: !item.available })
                      }
                      className={`min-h-10 cursor-pointer rounded-xl px-3.5 py-2 text-xs font-extrabold transition-colors ${
                        item.available
                          ? "bg-[#1F7A3D] text-white"
                          : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      {item.available ? "Available" : "Sold Out"}
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteItem(item.id)}
                      aria-label={`Delete ${item.name}`}
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
