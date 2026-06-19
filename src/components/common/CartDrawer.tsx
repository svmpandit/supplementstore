"use client";

import React from "react";
import { X, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      
      {/* Blurred Backdrop */}
      <div 
        className="fixed inset-0 bg-black/45 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Slide-out Cart Panel */}
      <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between transform transition-transform duration-300 ease-in-out border-l border-gray-100">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-[#fafafa]">
          <div className="flex items-center gap-2 text-gray-800">
            <ShoppingBag className="h-5 w-5 text-brand-red" />
            <h2 className="text-lg font-black tracking-tight">Your Shopping Cart</h2>
          </div>
          <button 
            onClick={onClose}
            className="h-9 w-9 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="h-16 w-16 bg-brand-peach border border-brand-peach-dark rounded-full flex items-center justify-center text-brand-red mb-4">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <p className="text-gray-500 font-bold">Your cart is empty</p>
              <p className="text-xs text-gray-400 mt-1 max-w-[200px]">Add premium health supplements to get started!</p>
              <button 
                onClick={onClose}
                className="mt-4 px-5 py-2.5 bg-brand-red hover:bg-brand-red-dark text-white font-extrabold text-sm rounded-xl transition-all shadow-md"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item) => {
              const price = item.product.salePrice || item.product.price;
              return (
                <div 
                  key={item.product.id} 
                  className="flex gap-4 p-4 border border-gray-100 rounded-2xl bg-[#fafafa] relative group transition-all duration-300 hover:border-gray-200"
                >
                  {/* Product Image */}
                  <div className="relative h-20 w-20 flex-shrink-0 bg-white rounded-xl border border-gray-100 overflow-hidden">
                    <img 
                      src={item.product.image} 
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-extrabold text-gray-800 text-sm leading-snug line-clamp-1">
                        {item.product.name}
                      </h3>
                      <p className="text-xs text-gray-400 capitalize mt-0.5">{item.product.category}</p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      {/* Price */}
                      <span className="font-black text-brand-red text-sm">
                        ₹{(price * item.quantity).toFixed(2)}
                      </span>

                      {/* Quantity Controls */}
                      <div className="flex items-center border border-gray-200 bg-white rounded-lg px-1 py-0.5 shadow-sm">
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 hover:bg-gray-50 text-gray-500 rounded transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2 text-xs font-black text-gray-700 min-w-[16px] text-center">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 hover:bg-gray-50 text-gray-500 rounded transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button 
                    onClick={() => removeFromCart(item.product.id)}
                    className="absolute top-2 right-2 text-gray-400 hover:text-red-500 p-1 rounded-full transition-colors"
                    aria-label="Remove Item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer with Subtotal & Checkout */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-gray-100 bg-[#fafafa] space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-500 font-bold text-sm uppercase tracking-wider">Subtotal</span>
              <span className="text-xl font-black text-gray-800">₹{cartTotal.toFixed(2)}</span>
            </div>
            
            <p className="text-[10px] text-gray-400 text-center leading-normal">
              Shipping, taxes, and discounts calculated at checkout. Safe and secure payment options.
            </p>

            <Link 
              href="/checkout"
              onClick={onClose}
              className="flex w-full items-center justify-center h-12 rounded-xl bg-brand-red text-white font-black text-base shadow-lg hover:bg-brand-red-dark transition-all duration-300 hover:scale-[1.01]"
            >
              Checkout Now
            </Link>
          </div>
        )}

      </div>
    </div>
  );
};
