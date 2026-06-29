"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { openRazorpayCheckout } from "@/lib/razorpayService";
import { getCurrentUser } from "@/lib/userService";
import { createOrder } from "@/lib/orderService";
import { User, Address } from "@/types/user";
import { LogoSVG } from "@/components/common/Logo";
import { ArrowLeft, CreditCard, Truck, CheckCircle, ShoppingBag, MapPin, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  // Form states
  const [street, setStreet] = useState("");
  const [city, setCity] = useState(siteConfig.city);
  const [state, setState] = useState("Maharashtra");
  const [pincode, setPincode] = useState(siteConfig.stateAddress.split("- ")[1] || "422001");
  const [landmark, setLandmark] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "razorpay">("cod");

  // Flow states
  const [loading, setLoading] = useState(false);
  const [successOrderId, setSuccessOrderId] = useState<string | null>(null);

  useEffect(() => {
    const currUser = getCurrentUser();
    setUser(currUser);
    
    // Auto-fill address if user has saved ones
    if (currUser && currUser.addresses && currUser.addresses.length > 0) {
      const addr = currUser.addresses[0];
      setStreet(addr.street);
      setCity(addr.city);
      setState(addr.state);
      setPincode(addr.pincode);
      setLandmark(addr.landmark || "");
    }
  }, []);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    const shippingAddress: Address = {
      type: "home",
      street,
      city,
      state,
      pincode,
      landmark
    };

    setLoading(true);

    const orderData = {
      user_id: user ? user.id : "guest-user",
      items: cartItems.map(item => ({
        product_id: item.product.id,
        name: item.product.name,
        price: item.product.salePrice || item.product.price,
        quantity: item.quantity,
        image: item.product.image
      })),
      total: cartTotal,
      payment_status: paymentMethod === "cod" ? ("pending" as const) : ("paid" as const),
      order_status: "pending" as const,
      shipping_address: shippingAddress,
      payment_method: paymentMethod
    };

    if (paymentMethod === "razorpay") {
      try {
        await openRazorpayCheckout({
          amount: cartTotal,
          name: user ? user.name : "Guest Customer",
          email: user ? user.email : "guest@example.com",
          phone: user ? user.phone : "9999999999",
          onSuccess: async (response) => {
            const orderId = await createOrder({
              ...orderData,
              transaction_id: response.razorpay_payment_id
            });
            clearCart();
            setSuccessOrderId(orderId);
            setLoading(false);
          },
          onDismiss: () => {
            setLoading(false);
          }
        });
      } catch (err) {
        console.error(err);
        alert("Payment process failed. Please try again or choose COD.");
        setLoading(false);
      }
    } else {
      // COD flow
      try {
        const orderId = await createOrder(orderData);
        clearCart();
        setSuccessOrderId(orderId);
      } catch (err) {
        console.error(err);
        alert("Failed to place order. Please try again.");
      } finally {
        setLoading(false);
      }
    }
  };

  // Success view
  if (successOrderId) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6 py-12 text-center">
        <div className="h-16 w-16 text-green-500 bg-green-50 border border-green-200 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="h-10 w-10 shrink-0" />
        </div>
        <h1 className="text-3xl font-black text-gray-800">Order Placed Successfully!</h1>
        <p className="text-sm text-gray-400 mt-2 max-w-md">
          Your order has been recorded. Reference ID: <span className="font-extrabold text-gray-700">{successOrderId}</span>
        </p>
        <p className="text-xs text-gray-400 mt-1">
          {paymentMethod === "cod" 
            ? "Please keep cash ready for Delivery." 
            : "Payment confirmed via Razorpay."}
        </p>
        
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Link 
            href="/"
            className="px-6 py-3 bg-brand-red hover:bg-brand-red-dark text-white font-black text-sm rounded-xl shadow-md transition-colors"
          >
            Continue Shopping
          </Link>
          <Link 
            href="/orders"
            className="px-6 py-3 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-extrabold text-sm rounded-xl transition-colors"
          >
            View Order History
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        
        {/* Header navigation */}
        <div className="flex items-center justify-between pb-6 border-b border-gray-200 mb-8">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-500 hover:text-brand-red transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Continue Shopping
          </Link>
          <div className="flex items-center gap-2">
            <LogoSVG className="h-8 w-8 text-brand-red" />
            <span className="font-black text-sm text-gray-800">{siteConfig.name}</span>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-white shadow-xl rounded-3xl border border-gray-100 max-w-md mx-auto">
            <ShoppingBag className="h-12 w-12 text-brand-red mx-auto mb-4" />
            <h2 className="text-xl font-black text-gray-800">Your cart is empty</h2>
            <p className="text-xs text-gray-400 mt-1">Add items before going to checkout.</p>
            <Link href="/" className="mt-6 inline-block px-6 py-3 bg-brand-red hover:bg-brand-red-dark text-white font-black text-sm rounded-xl shadow-md">
              Return to Store
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Form & Address Details */}
            <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-6">
              
              {/* Login Alert if Guest */}
              {!user && (
                <div className="p-4 rounded-2xl bg-yellow-50 border border-yellow-200 text-yellow-800 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-extrabold">Checking out as Guest.</span> Sign in to save address & track orders.
                  </div>
                  <Link href="/login" className="px-3 py-1.5 bg-yellow-600 hover:bg-yellow-700 text-white font-bold rounded-lg transition-colors shrink-0">
                    Sign In
                  </Link>
                </div>
              )}

              {/* Delivery Address Section */}
              <div className="bg-white p-6 shadow-md rounded-3xl border border-gray-100 space-y-4">
                <div className="flex items-center gap-2 border-b border-gray-50 pb-3">
                  <MapPin className="h-5 w-5 text-brand-red" />
                  <h2 className="text-lg font-black text-gray-800">Shipping Address</h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="chk-street" className="block text-xs font-extrabold text-gray-700 mb-1">
                      Street Address
                    </label>
                    <input
                      id="chk-street"
                      type="text"
                      required
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="e.g. Flat 301, Rohini Apartment, Gangapur Road"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red bg-gray-50 text-sm font-medium transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label htmlFor="chk-city" className="block text-xs font-extrabold text-gray-700 mb-1">
                        City
                      </label>
                      <input
                        id="chk-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder={siteConfig.city}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red bg-gray-50 text-sm font-medium transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-state" className="block text-xs font-extrabold text-gray-700 mb-1">
                        State
                      </label>
                      <input
                        id="chk-state"
                        type="text"
                        required
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        placeholder="Maharashtra"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red bg-gray-50 text-sm font-medium transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-pin" className="block text-xs font-extrabold text-gray-700 mb-1">
                        Pincode
                      </label>
                      <input
                        id="chk-pin"
                        type="text"
                        required
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        placeholder="422001"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red bg-gray-50 text-sm font-medium transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="chk-landmark" className="block text-xs font-extrabold text-gray-700 mb-1">
                      Landmark (Optional)
                    </label>
                    <input
                      id="chk-landmark"
                      type="text"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      placeholder="e.g. Near Saraswat Bank"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red bg-gray-50 text-sm font-medium transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="bg-white p-6 shadow-md rounded-3xl border border-gray-100 space-y-4">
                <div className="flex items-center gap-2 border-b border-gray-50 pb-3">
                  <CreditCard className="h-5 w-5 text-brand-red" />
                  <h2 className="text-lg font-black text-gray-800">Payment Method</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* COD */}
                  <label className={`flex gap-4 p-4 rounded-2xl border-2 cursor-pointer items-start transition-all ${
                    paymentMethod === "cod" 
                      ? "border-brand-red bg-brand-peach/30" 
                      : "border-gray-100 hover:border-gray-200"
                  }`}>
                    <input 
                      type="radio" 
                      name="payment_method" 
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                      className="mt-1 accent-brand-red"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <Truck className="h-4 w-4 text-brand-red shrink-0" />
                        <span className="font-extrabold text-sm text-gray-800">Cash on Delivery (COD)</span>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-0.5">Pay in cash when our courier partner delivers the box.</p>
                    </div>
                  </label>

                  {/* Razorpay */}
                  <label className={`flex gap-4 p-4 rounded-2xl border-2 cursor-pointer items-start transition-all ${
                    paymentMethod === "razorpay" 
                      ? "border-brand-red bg-brand-peach/30" 
                      : "border-gray-100 hover:border-gray-200"
                  }`}>
                    <input 
                      type="radio" 
                      name="payment_method" 
                      checked={paymentMethod === "razorpay"}
                      onChange={() => setPaymentMethod("razorpay")}
                      className="mt-1 accent-brand-red"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <CreditCard className="h-4 w-4 text-brand-red shrink-0" />
                        <span className="font-extrabold text-sm text-gray-800">Razorpay Secure Online</span>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-0.5">Pay via UPI, Card, Net Banking, or Wallet instantly.</p>
                    </div>
                  </label>

                </div>
              </div>

              {/* Place Order CTA */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 h-12 rounded-xl bg-brand-red text-white hover:bg-brand-red-dark font-black text-base shadow-lg transition-all active:scale-[0.99] disabled:bg-gray-300"
              >
                {loading ? (
                  <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  paymentMethod === "cod" ? "Place Order (COD)" : "Pay Now with Razorpay"
                )}
              </button>
            </form>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-6 shadow-md rounded-3xl border border-gray-100 space-y-4 sticky top-24">
                <h2 className="text-base font-black text-gray-800 border-b border-gray-50 pb-3">Order Summary</h2>

                {/* Items List */}
                <div className="max-h-60 overflow-y-auto space-y-3.5 pr-2">
                  {cartItems.map((item) => {
                    const price = item.product.salePrice || item.product.price;
                    return (
                      <div key={item.product.id} className="flex gap-3 items-center">
                        <div className="h-12 w-12 bg-[#fafafa] border border-gray-100 rounded-lg flex items-center justify-center p-1 overflow-hidden shrink-0">
                          <img src={item.product.image} alt={item.product.name} className="object-contain h-full w-full" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-extrabold text-xs text-gray-800 truncate">{item.product.name}</h4>
                          <p className="text-[10px] text-gray-400 mt-0.5">Qty: {item.quantity} • ₹{price.toFixed(2)}</p>
                        </div>
                        <span className="font-black text-xs text-gray-800 shrink-0">
                          ₹{(price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Calculations */}
                <div className="border-t border-gray-50 pt-4 space-y-2.5 text-xs font-bold text-gray-500">
                  <div className="flex justify-between">
                    <span>Items Subtotal</span>
                    <span className="text-gray-700">₹{cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping Fee</span>
                    <span className="text-green-600 uppercase">Free Delivery</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-50 pt-3 text-sm font-black text-gray-850">
                    <span>Total Amount</span>
                    <span className="text-brand-red">₹{cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 flex gap-2.5 items-start">
                  <ShieldCheck className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-extrabold text-xs text-gray-800">100% Secure Checkout</h5>
                    <p className="text-[9px] text-gray-400 leading-normal mt-0.5">Your personal data is encrypted and completely safe. Products are shipped directly from {siteConfig.city} warehouses.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
