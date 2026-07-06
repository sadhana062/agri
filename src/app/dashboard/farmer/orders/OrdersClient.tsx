"use client";

import React, { useState } from "react";
import { updateOrderStatus } from "@/actions/farmer";
import { Clock, Check, Truck, XCircle, ChevronRight, Mail, ClipboardCheck } from "lucide-react";

interface Order {
  id: string;
  totalAmount: number;
  status: string;
  createdAt: Date;
  buyer: {
    companyName: string;
    importExportLicense: string | null;
  };
  items: any[];
  payment: any;
}

export default function OrdersClient({
  initialOrders,
  userId,
}: {
  initialOrders: any[];
  userId: string;
}) {
  const [orders, setProducts] = useState<Order[]>(initialOrders);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId);
    try {
      const res = await updateOrderStatus(orderId, newStatus, userId);
      if (res.success) {
        setProducts(
          orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
        );
      } else {
        alert(res.error || "Failed to update order status");
      }
    } catch (err: any) {
      alert("Error updating order");
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "PENDING":
        return <Clock className="h-4 w-4 text-amber-500" />;
      case "ACCEPTED":
        return <Check className="h-4 w-4 text-emerald-500" />;
      case "SHIPPED":
        return <Truck className="h-4 w-4 text-blue-500" />;
      case "DELIVERED":
        return <ClipboardCheck className="h-4 w-4 text-violet-500" />;
      default:
        return <XCircle className="h-4 w-4 text-red-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Procurement Contracts</h2>
        <p className="text-xs text-slate-400 mt-1">Review corporate buying inquiries and shipping states.</p>
      </div>

      <div className="space-y-4">
        {orders.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 p-12 border border-slate-200/60 dark:border-slate-800 rounded-2xl text-center text-slate-400 text-sm">
            No incoming orders listed yet. Active listings attract buyers.
          </div>
        ) : (
          orders.map((order) => (
            <div
              key={order.id}
              className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-shadow"
            >
              {/* Order Specs */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                  <span className="font-mono text-slate-900 dark:text-white text-sm">#{order.id.slice(0, 8)}</span>
                  <span>•</span>
                  <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  Buyer: {order.buyer.companyName}
                </h3>
                <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
                  <p>
                    <span className="font-bold">License:</span> {order.buyer.importExportLicense || "Domestic Trade Only"}
                  </p>
                  <p>
                    <span className="font-bold">Crops Sourced:</span>{" "}
                    {order.items.map(i => `${i.quantity} ${i.product.unit} of ${i.product.name}`).join(", ")}
                  </p>
                </div>
              </div>

              {/* Order Status details */}
              <div className="flex flex-col md:items-end justify-between gap-4 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100 dark:border-slate-800/80">
                <div className="text-left md:text-right">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Contract Value</span>
                  <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                    ${order.totalAmount.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-400 mr-2 flex items-center gap-1.5 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 border border-slate-100 dark:border-slate-800 rounded-xl">
                    {getStatusIcon(order.status)}
                    {order.status}
                  </span>

                  {/* Accept/Ship/Cancel Buttons */}
                  {order.status === "PENDING" && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleStatusChange(order.id, "ACCEPTED")}
                        disabled={updatingId === order.id}
                        className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 text-white font-bold text-xs rounded-xl shadow transition-all active:scale-95"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleStatusChange(order.id, "CANCELLED")}
                        disabled={updatingId === order.id}
                        className="px-3.5 py-2 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-red-500 rounded-xl transition-colors"
                      >
                        Decline
                      </button>
                    </div>
                  )}

                  {order.status === "ACCEPTED" && (
                    <button
                      onClick={() => handleStatusChange(order.id, "SHIPPED")}
                      disabled={updatingId === order.id}
                      className="px-4.5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow transition-all active:scale-95 flex items-center gap-1"
                    >
                      <Truck className="h-4 w-4" /> Ship Batch
                    </button>
                  )}

                  {order.status === "SHIPPED" && (
                    <button
                      onClick={() => handleStatusChange(order.id, "DELIVERED")}
                      disabled={updatingId === order.id}
                      className="px-4.5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs rounded-xl shadow transition-all active:scale-95 flex items-center gap-1"
                    >
                      <ClipboardCheck className="h-4 w-4" /> Deliver Batch
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
