import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Heart, ShoppingBag, ArrowUpRight } from "lucide-react";

export default async function CompanyWishlistPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "COMPANY_BUYER") {
    redirect("/auth/login?error=UnauthorizedCompany");
  }

  const wishlist = await db.wishlist.findMany({
    where: { userId: session.user.id },
    include: {
      product: {
        include: { farmer: true },
      },
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Procurement Wishlist</h2>
        <p className="text-xs text-slate-400 mt-1">Saved crop listings and batches monitored for pricing adjustments.</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-16 text-center text-slate-400">
          <Heart className="mx-auto h-12 w-12 text-slate-350 dark:text-slate-800 mb-4" />
          <h4 className="font-bold text-slate-900 dark:text-white">Wishlist is Empty</h4>
          <p className="text-xs text-slate-400 mt-1.5 mb-6">Browse listed crops in the marketplace catalog to save them.</p>
          <Link
            href="/marketplace"
            className="inline-flex px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow"
          >
            Explore Marketplace
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {wishlist.map((item: any) => (
            <div
              key={item.id}
              className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Crop Batch</span>
                <h3 className="font-bold text-slate-900 dark:text-white text-base line-clamp-1">{item.product.name}</h3>
                <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">{item.product.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex justify-between items-center mt-6">
                <div>
                  <span className="text-[9px] text-slate-400 font-bold block">Pricing</span>
                  <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                    ${item.product.price} <span className="text-xs text-slate-500 font-normal">/ {item.product.unit}</span>
                  </span>
                </div>

                <Link
                  href="/marketplace"
                  className="p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-700 hover:text-emerald-500 hover:border-emerald-500 transition-colors"
                >
                  <ArrowUpRight className="h-4.5 w-4.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
