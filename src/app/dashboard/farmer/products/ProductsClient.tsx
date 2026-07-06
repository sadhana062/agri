"use client";

import React, { useState } from "react";
import { Plus, Edit3, Trash2, X, Loader2, AlertCircle, ShoppingBag } from "lucide-react";
import { createProduct, updateProduct, deleteProduct } from "@/actions/farmer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ProductSchema } from "@/validators";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  unit: string;
  imageUrl: string | null;
  categoryId: string;
}

export default function ProductsClient({
  initialProducts,
  categories,
  userId,
}: {
  initialProducts: Product[];
  categories: any[];
  userId: string;
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(ProductSchema),
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      quantity: 0,
      unit: "tons",
      categoryId: categories[0]?.id || "",
      imageUrl: "",
    },
  });

  const watchImageUrl = watch("imageUrl");
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();
      if (result.success) {
        setValue("imageUrl", result.url);
      } else {
        alert("Image upload failed");
      }
    } catch (err) {
      console.error(err);
      alert("Image upload error");
    } finally {
      setUploading(false);
    }
  };

  const handleOpenAdd = () => {
    setEditProduct(null);
    reset({
      name: "",
      description: "",
      price: 0,
      quantity: 0,
      unit: "tons",
      categoryId: categories[0]?.id || "",
      imageUrl: "",
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditProduct(p);
    setValue("name", p.name);
    setValue("description", p.description);
    setValue("price", p.price);
    setValue("quantity", p.quantity);
    setValue("unit", p.unit);
    setValue("categoryId", p.categoryId);
    setValue("imageUrl", p.imageUrl || "");
    setModalOpen(true);
  };

  const handleDelete = async (productId: string) => {
    if (confirm("Are you sure you want to delete this listing?")) {
      const res = await deleteProduct(productId, userId);
      if (res.success) {
        setProducts(products.filter((p) => p.id !== productId));
      } else {
        alert(res.error || "Failed to delete listing");
      }
    }
  };

  const onSubmit = async (data: any) => {
    setLoading(true);
    setError(null);

    try {
      if (editProduct) {
        const res = await updateProduct(editProduct.id, userId, data);
        if (res.success) {
          setProducts(
            products.map((p) =>
              p.id === editProduct.id ? { ...p, ...data } : p
            )
          );
          setModalOpen(false);
        } else {
          setError(res.error || "Failed to update crop batch");
        }
      } else {
        const res = await createProduct(userId, data);
        if (res.success) {
          // Re-fetch/add new
          setProducts([res.product as any, ...products]);
          setModalOpen(false);
        } else {
          setError(res.error || "Failed to list crop batch");
        }
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Crop Listings</h2>
          <p className="text-xs text-slate-400 mt-1">Manage listed crop batches and available inventory sizes.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-1.5 px-4.5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow transition-all active:scale-95"
        >
          <Plus className="h-4.5 w-4.5" />
          List Crop Batch
        </button>
      </div>

      {/* Table grid */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="p-4">Crop Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">Unit Price</th>
                <th className="p-4">Stock Available</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {products.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-slate-400 font-medium">
                    No crops listed yet. Click 'List Crop Batch' to start.
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p.id} className="text-slate-700 dark:text-slate-300">
                    <td className="p-4 font-bold text-slate-950 dark:text-white flex items-center gap-3">
                      {p.imageUrl ? (
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          className="h-8 w-8 object-cover rounded-lg border border-slate-200 dark:border-slate-800"
                        />
                      ) : (
                        <div className="h-8 w-8 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-400">
                          <ShoppingBag className="h-4 w-4" />
                        </div>
                      )}
                      <span>{p.name}</span>
                    </td>
                    <td className="p-4">
                      {categories.find((c) => c.id === p.categoryId)?.name || "General"}
                    </td>
                    <td className="p-4 font-bold text-emerald-600 dark:text-emerald-400">
                      ${p.price} / {p.unit}
                    </td>
                    <td className="p-4 font-medium">
                      {p.quantity} {p.unit}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(p)}
                        className="p-2 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-emerald-500 rounded-lg transition-colors"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="p-2 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-red-500 rounded-lg transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CRUD Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex justify-center items-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative animate-fade-in max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-6">
              {editProduct ? "Modify Crop Listing" : "List New Crop Batch"}
            </h3>

            {error && (
              <div className="bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300 border border-red-100 p-4 rounded-xl flex gap-3 text-xs mb-6">
                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Product Image / Photo
                </label>
                <div className="flex items-center gap-4">
                  {watchImageUrl ? (
                    <img
                      src={watchImageUrl}
                      alt="Crop preview"
                      className="h-14 w-14 object-cover rounded-xl border border-slate-200 dark:border-slate-800 flex-shrink-0"
                    />
                  ) : (
                    <div className="h-14 w-14 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-center text-slate-400 flex-shrink-0">
                      <ShoppingBag className="h-6 w-6" />
                    </div>
                  )}
                  <div className="flex-grow">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      disabled={uploading}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                    />
                    {uploading && (
                      <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1">
                        <Loader2 className="h-3 w-3 animate-spin" /> Uploading crop image...
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Crop Name
                </label>
                <input
                  type="text"
                  placeholder="Organic Durum Wheat"
                  {...register("name")}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
                />
                {errors.name && <p className="text-[10px] text-red-500 mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Crop Category
                </label>
                <select
                  {...register("categoryId")}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Unit Price ($)
                  </label>
                  <input
                    type="number"
                    placeholder="280"
                    {...register("price")}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
                  />
                  {errors.price && <p className="text-[10px] text-red-500 mt-1">{errors.price.message}</p>}
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Unit Type
                  </label>
                  <input
                    type="text"
                    placeholder="tons"
                    {...register("unit")}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
                  />
                  {errors.unit && <p className="text-[10px] text-red-500 mt-1">{errors.unit.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Available Quantity
                </label>
                <input
                  type="number"
                  placeholder="50"
                  {...register("quantity")}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
                />
                {errors.quantity && <p className="text-[10px] text-red-500 mt-1">{errors.quantity.message}</p>}
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Description (Optional)
                </label>
                <textarea
                  rows={4}
                  placeholder="Provide specifications, quality testing details, water source information... (Optional, defaults if empty)"
                  {...register("description")}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-white"
                ></textarea>
                {errors.description && <p className="text-[10px] text-red-500 mt-1">{errors.description.message}</p>}
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4.5 py-3 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 text-white text-xs font-bold rounded-xl shadow flex items-center justify-center gap-1.5"
                >
                  {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                  {editProduct ? "Save Changes" : "Create Batch Listing"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
