"use client";

import React, { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Tag, Box, DollarSign, Star, Heart, CheckCircle2, AlertCircle, ShoppingBag, X } from "lucide-react";
import { toggleWishlist, placeOrder } from "@/actions/company";
import confetti from "canvas-confetti";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  unit: string;
  imageUrl: string | null;
  category: { id: string; name: string };
  farmer: {
    id: string;
    farmName: string;
    farmLocation: string;
    farmSize: number | null;
    farmDescription: string | null;
    user: {
      name: string | null;
    } | null;
  };
  reviews: any[];
}

export default function MarketplaceClient({
  initialProducts,
  categories,
  initialSearch,
}: {
  initialProducts: any[];
  categories: any[];
  initialSearch?: string;
}) {
  const { data: session } = useSession();
  const router = useRouter();

  const [products] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState(initialSearch || "");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Checkout Form States
  const [quantity, setQuantity] = useState(10);
  const [paymentMethod, setPaymentMethod] = useState("Bank Transfer");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Filter products based on client inputs
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === "ALL" || p.category.id === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleToggleWishlist = async (productId: string) => {
    if (!session) {
      router.push("/auth/login?error=SignInRequired");
      return;
    }
    const res = await toggleWishlist(session.user.id, productId);
    if (res.success) {
      alert(res.added ? "Added to wishlist" : "Removed from wishlist");
    }
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session) {
      router.push("/auth/login?error=SignInRequired");
      return;
    }

    if (session.user.role !== "COMPANY_BUYER") {
      setMessage({ type: "error", text: "Only verified corporate buyers can place procurement orders." });
      return;
    }

    if (!selectedProduct) return;

    setIsSubmitting(true);
    setMessage(null);

    try {
      const res = await placeOrder(session.user.id, {
        productId: selectedProduct.id,
        quantity: Number(quantity),
        paymentMethod,
      });

      if (res.success) {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
        });
        setMessage({
          type: "success",
          text: `Order placed successfully! Order ID: #${(res as any).order?.id.slice(0, 8)}. Check your Dashboard to track shipping.`,
        });
        setQuantity(10);
      } else {
        setMessage({ type: "error", text: res.error || "Order transaction failed" });
      }
    } catch (err: any) {
      setMessage({ type: "error", text: err.message || "Something went wrong" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page Header */}
      <div className="mb-10 text-center md:text-left">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Crop Marketplace
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm sm:text-base">
          Browse premium crops listed by verified farmers, filter parameters, and request contract fulfillment.
        </p>
      </div>

      {/* Filters Area */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="md:col-span-2 relative flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 focus-within:ring-2 focus-within:ring-emerald-500">
          <Search className="text-slate-400 h-5 w-5 flex-shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search crop batches..."
            className="w-full bg-transparent px-3 py-3 text-slate-800 dark:text-white placeholder-slate-400 text-sm focus:outline-none"
          />
        </div>

        <div className="relative">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="ALL">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-16 text-center">
          <AlertCircle className="mx-auto h-12 w-12 text-slate-400 mb-4" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">No crop listings match</h3>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
            Try adjusting your search terms or selecting another category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col justify-between group"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-slate-100 dark:bg-slate-800">
                {p.imageUrl ? (
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <ShoppingBag className="h-12 w-12" />
                  </div>
                )}
                <div className="absolute top-4 left-4 bg-emerald-600 text-white font-semibold text-xs px-3 py-1 rounded-full shadow-md">
                  {p.category.name}
                </div>
                <button
                  onClick={() => handleToggleWishlist(p.id)}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border border-slate-200 dark:border-slate-800 text-slate-600 hover:text-red-500 hover:scale-105 active:scale-95 transition-all"
                >
                  <Heart className="h-4.5 w-4.5" />
                </button>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1">
                      {p.name}
                    </h3>
                  </div>
                  <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider mb-2">
                    Farmer: {p.farmer.user?.name || "Farmer"} ({p.farmer.farmName})
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
                    {p.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-6 bg-slate-50 dark:bg-slate-950 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 font-medium">
                      <MapPin className="h-4 w-4 text-emerald-600" />
                      <span className="truncate">{p.farmer.farmLocation}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 font-medium">
                      <Box className="h-4 w-4 text-emerald-600" />
                      <span>{p.quantity} {p.unit}</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800/80">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Price per unit</span>
                    <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                      ${p.price} <span className="text-xs text-slate-500 font-normal">/ {p.unit}</span>
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedProduct(p)}
                    className="px-4.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-bold rounded-xl shadow-md transition-all"
                  >
                    Procure Batch
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Procurement / Order Dialog Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-sm flex justify-center items-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl relative animate-fade-in max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                setSelectedProduct(null);
                setMessage(null);
              }}
              className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-600 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-8">
              {/* Product Header details */}
              <div className="mb-6">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-1">
                  {selectedProduct.category.name} Procurement Offer
                </span>
                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {selectedProduct.name}
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                  Origin Farm: <span className="font-bold text-slate-700 dark:text-slate-200">{selectedProduct.farmer.farmName}</span> ({selectedProduct.farmer.farmLocation})
                </p>
              </div>

              {/* Product Info panels */}
              <div className="grid grid-cols-3 gap-4 mb-6 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 text-center">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Price</span>
                  <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">${selectedProduct.price} / {selectedProduct.unit}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Stock Available</span>
                  <span className="text-base font-extrabold text-slate-800 dark:text-slate-200">{selectedProduct.quantity} {selectedProduct.unit}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Farm Size</span>
                  <span className="text-base font-extrabold text-slate-800 dark:text-slate-200">{selectedProduct.farmer.farmSize || 10} acres</span>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Description</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedProduct.description}
                </p>
              </div>

              {/* Order form */}
              <form onSubmit={handleOrderSubmit} className="pt-6 border-t border-slate-100 dark:border-slate-800">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
                  Procurement Order Sheet
                </h3>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Order Quantity ({selectedProduct.unit})
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={selectedProduct.quantity}
                      value={quantity}
                      onChange={(e) => setQuantity(Math.min(selectedProduct.quantity, Math.max(1, Number(e.target.value))))}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Payment Method
                    </label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="Bank Transfer">Bank Transfer (Escrow)</option>
                      <option value="Letter of Credit">Letter of Credit</option>
                      <option value="Card Payment">Corporate Card Payment</option>
                    </select>
                  </div>
                </div>

                {/* Pricing summary */}
                <div className="flex justify-between items-center bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/60 p-4.5 rounded-2xl mb-6">
                  <span className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">Procurement Total Amount:</span>
                  <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                    ${(selectedProduct.price * quantity).toLocaleString()}
                  </span>
                </div>

                {/* Notifications & Action response */}
                {message && (
                  <div
                    className={`p-4.5 rounded-2xl flex gap-3 text-sm mb-6 ${
                      message.type === "success"
                        ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-100"
                        : "bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300 border border-red-100"
                    }`}
                  >
                    {message.type === "success" ? (
                      <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="h-5 w-5 flex-shrink-0" />
                    )}
                    <span>{message.text}</span>
                  </div>
                )}

                {/* Action button */}
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProduct(null);
                      setMessage(null);
                    }}
                    className="px-5 py-3 border border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting || selectedProduct.quantity <= 0}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 disabled:cursor-not-allowed text-white text-sm font-bold rounded-xl shadow-lg transition-all"
                  >
                    {isSubmitting ? "Processing Transaction..." : "Place Bulk Purchase Order"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
