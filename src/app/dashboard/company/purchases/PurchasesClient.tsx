"use client";

import React, { useState } from "react";
import { ShoppingBag, Calendar, User, DollarSign, Box, AlertCircle } from "lucide-react";

interface Purchase {
  id: string;
  quantityPurchased: number;
  totalAmount: number;
  purchaseDate: Date | string;
  product: {
    name: string;
    imageUrl: string | null;
    unit: string;
    farmer: {
      farmName: string;
      user: {
        name: string | null;
      } | null;
    };
  };
}

export default function PurchasesClient({
  initialPurchases,
}: {
  initialPurchases: any[];
}) {
  const [purchases] = useState<Purchase[]>(initialPurchases);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Buyer Purchase History</h2>
        <p className="text-xs text-slate-400 mt-1">
          Review details of your completed crop purchases and transactions.
        </p>
      </div>

      <div className="space-y-4">
        {purchases.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 p-12 border border-slate-200/60 dark:border-slate-800 rounded-3xl text-center text-slate-400">
            <AlertCircle className="h-12 w-12 mx-auto mb-4 text-slate-300" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">No Purchases Found</h3>
            <p className="text-xs">Browse the Crop Marketplace to place procurement orders.</p>
          </div>
        ) : (
          purchases.map((purchase) => (
            <div
              key={purchase.id}
              className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-all duration-200"
            >
              {/* Product Info with Image Thumbnail */}
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden flex-shrink-0 border border-slate-100 dark:border-slate-800 flex items-center justify-center">
                  {purchase.product.imageUrl ? (
                    <img
                      src={purchase.product.imageUrl}
                      alt={purchase.product.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ShoppingBag className="h-6 w-6 text-slate-400" />
                  )}
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                    <span className="font-mono text-slate-900 dark:text-slate-200 text-xs">#{purchase.id.slice(0, 8)}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(purchase.purchaseDate).toLocaleString()}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">
                    {purchase.product.name}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400 font-medium">
                    <span className="flex items-center gap-1">
                      <User className="h-3.5 w-3.5 text-emerald-600" />
                      Farmer: {purchase.product.farmer.user?.name || "Farmer"} ({purchase.product.farmer.farmName})
                    </span>
                  </div>
                </div>
              </div>

              {/* Purchase Quantities and Pricing */}
              <div className="flex flex-col md:items-end gap-2 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100 dark:border-slate-800">
                <div className="flex flex-row md:flex-col justify-between items-center md:items-end gap-x-4">
                  <div className="text-left md:text-right">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Quantity</span>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                      <Box className="h-3.5 w-3.5 text-emerald-600" />
                      {purchase.quantityPurchased} {purchase.product.unit}
                    </span>
                  </div>
                  <div className="text-right mt-0 md:mt-2">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Amount Paid</span>
                    <span className="text-base font-black text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5 justify-end">
                      ${purchase.totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
