"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getOrdersByUser } from "@/lib/orderService";
import { getCurrentUser } from "@/lib/userService";
import { Order } from "@/types/order";
import { User } from "@/types/user";
import { LogoSVG } from "@/components/common/Logo";
import { ArrowLeft, Clock, ShoppingBag, Eye, ShieldAlert, BadgeCheck } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const currUser = getCurrentUser();
    setUser(currUser);

    async function loadOrders() {
      if (currUser) {
        const orderHistory = await getOrdersByUser(currUser.id);
        setOrders(orderHistory);
      } else {
        // Fallback to guest orders from localstorage
        const orderHistory = await getOrdersByUser("guest-user");
        setOrders(orderHistory);
      }
      setLoading(false);
    }
    loadOrders();
  }, []);

  const getStatusColor = (status: Order["order_status"]) => {
    switch (status) {
      case "pending": return "bg-yellow-50 text-yellow-700 border-yellow-100";
      case "processing": return "bg-blue-50 text-blue-700 border-blue-100";
      case "shipped": return "bg-purple-50 text-purple-700 border-purple-100";
      case "delivered": return "bg-green-50 text-green-700 border-green-100";
      case "cancelled": return "bg-red-50 text-red-700 border-red-100";
      default: return "bg-gray-50 text-gray-700 border-gray-100";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        
        {/* Navigation Header */}
        <div className="flex items-center justify-between pb-6 border-b border-gray-200 mb-8">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-500 hover:text-brand-red transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to Store
          </Link>
          <div className="flex items-center gap-2">
            <LogoSVG className="h-8 w-8 text-brand-red" />
            <span className="font-black text-sm text-gray-800">{siteConfig.name}</span>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-gray-800">Your Orders</h1>
              <p className="text-xs text-gray-400">
                Track your nutrition order shipment states and payment details
              </p>
            </div>
            {!user && (
              <Link 
                href="/login"
                className="inline-flex items-center justify-center h-10 px-4 bg-brand-red hover:bg-brand-red-dark text-white text-xs font-black rounded-xl shadow-md transition-colors"
              >
                Sign In to Sync History
              </Link>
            )}
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20 bg-white border border-gray-100 rounded-3xl shadow-sm">
              <span className="h-8 w-8 border-4 border-brand-red border-t-transparent rounded-full animate-spin" />
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-20 bg-white border border-gray-100 rounded-3xl shadow-sm max-w-md mx-auto">
              <ShoppingBag className="h-12 w-12 text-brand-red mx-auto mb-4" />
              <h3 className="font-black text-lg text-gray-800">No Orders Placed Yet</h3>
              <p className="text-xs text-gray-400 mt-1">Buy authentic sports supplements today!</p>
              <Link href="/" className="mt-6 inline-block px-6 py-3 bg-brand-red hover:bg-brand-red-dark text-white font-black text-sm rounded-xl shadow-md">
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div 
                  key={order.id} 
                  className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden"
                >
                  {/* Order Summary Line */}
                  <div className="p-6 bg-gray-50 border-b border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-bold text-gray-500">
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider">Order Reference</p>
                      <p className="text-gray-800 font-extrabold mt-0.5 truncate">{order.id}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider">Date Placed</p>
                      <p className="text-gray-800 font-extrabold mt-0.5">
                        {order.created_at ? new Date(order.created_at).toLocaleDateString("en-IN", {
                          year: "numeric", month: "short", day: "numeric"
                        }) : "Just now"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider">Total Amount</p>
                      <p className="text-brand-red font-black mt-0.5">₹{order.total.toFixed(2)}</p>
                    </div>
                    <div className="flex justify-start sm:justify-end items-center">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${getStatusColor(order.order_status)}`}>
                        {order.order_status}
                      </span>
                    </div>
                  </div>

                  {/* Order Items List */}
                  <div className="p-6 space-y-4">
                    <div className="space-y-3">
                      {order.items.map((item) => (
                        <div key={item.product_id} className="flex gap-4 items-center">
                          <div className="h-12 w-12 bg-[#fafafa] border border-gray-100 rounded-lg flex items-center justify-center p-1 overflow-hidden shrink-0">
                            <img src={item.image} alt={item.name} className="object-contain h-full w-full" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-extrabold text-sm text-gray-800 truncate">{item.name}</h4>
                            <p className="text-[10px] text-gray-400 mt-0.5">Qty: {item.quantity} • ₹{item.price.toFixed(2)}</p>
                          </div>
                          <span className="font-black text-sm text-gray-800">
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Shipping Address and Payment Info */}
                    <div className="border-t border-gray-100 pt-4 mt-4 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-gray-500">
                      <div>
                        <h5 className="font-extrabold text-gray-800 uppercase tracking-wider text-[10px] mb-1.5">Shipping Address</h5>
                        <p className="font-medium text-gray-700 leading-relaxed">
                          {order.shipping_address.street}, <br />
                          {order.shipping_address.city}, {order.shipping_address.state} - {order.shipping_address.pincode}
                          {order.shipping_address.landmark && ` (${order.shipping_address.landmark})`}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div>
                          <h5 className="font-extrabold text-gray-800 uppercase tracking-wider text-[10px] mb-1">Payment Information</h5>
                          <p className="font-medium text-gray-700">
                            Method: <span className="font-bold uppercase text-brand-red">{order.payment_method}</span>
                          </p>
                          <p className="font-medium text-gray-700 mt-0.5">
                            Status: <span className="font-bold capitalize">{order.payment_status}</span>
                          </p>
                        </div>
                        {order.transaction_id && (
                          <p className="text-[10px] text-gray-400 font-mono">Txn ID: {order.transaction_id}</p>
                        )}
                      </div>
                    </div>

                  </div>

                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
