"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser, logoutUser } from "@/lib/userService";
import { getAllProducts, createProduct, updateProduct, deleteProduct } from "@/lib/productService";
import { getAllOrders, updateOrderStatus } from "@/lib/orderService";
import { Product, Category } from "@/types/product";
import { Order } from "@/types/order";
import { User } from "@/types/user";
import { LogoSVG } from "@/components/common/Logo";
import { LogOut, ArrowLeft, Plus, Edit2, Trash2, ShieldCheck, ClipboardList, Package, Save, X, Calendar, AlertCircle } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function AdminDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"orders" | "products">("orders");
  const router = useRouter();

  // Product form states
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [prodName, setProdName] = useState("");
  const [prodPrice, setProdPrice] = useState("");
  const [prodSalePrice, setProdSalePrice] = useState("");
  const [prodImage, setProdImage] = useState("");
  const [prodDesc, setProdDesc] = useState("");
  const [prodCategory, setProdCategory] = useState<Category>("Protein");
  const [prodStock, setProdStock] = useState("10");

  useEffect(() => {
    const currUser = getCurrentUser();
    if (!currUser || currUser.role !== "admin") {
      router.push("/admin/login");
      return;
    }
    setUser(currUser);

    async function loadData() {
      const allProds = await getAllProducts();
      setProducts(allProds);
      const allOrds = await getAllOrders();
      setOrders(allOrds);
      setLoading(false);
    }
    loadData();
  }, [router]);

  const handleLogout = async () => {
    await logoutUser();
    router.push("/admin/login");
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName || !prodPrice) return;

    const newProdData: Partial<Product> = {
      name: prodName,
      price: parseFloat(prodPrice),
      salePrice: prodSalePrice ? parseFloat(prodSalePrice) : undefined,
      image: prodImage || "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=600&auto=format&fit=crop",
      description: prodDesc,
      category: prodCategory,
      onSale: !!prodSalePrice,
      stock: parseInt(prodStock)
    };

    const newId = await createProduct(newProdData);
    
    // Refresh local lists
    const updatedProds = await getAllProducts();
    setProducts(updatedProds);

    // Reset Form
    resetForm();
  };

  const handleEditClick = (prod: Product) => {
    setEditingProductId(prod.id);
    setProdName(prod.name);
    setProdPrice(prod.price.toString());
    setProdSalePrice(prod.salePrice ? prod.salePrice.toString() : "");
    setProdImage(prod.image);
    setProdDesc(prod.description);
    setProdCategory(prod.category);
    setProdStock(prod.stock ? prod.stock.toString() : "10");
    setShowAddForm(true);
  };

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProductId || !prodName || !prodPrice) return;

    const updatedData: Partial<Product> = {
      name: prodName,
      price: parseFloat(prodPrice),
      salePrice: prodSalePrice ? parseFloat(prodSalePrice) : undefined,
      image: prodImage,
      description: prodDesc,
      category: prodCategory,
      onSale: !!prodSalePrice,
      stock: parseInt(prodStock)
    };

    await updateProduct(editingProductId, updatedData);
    
    // Refresh local lists
    const updatedProds = await getAllProducts();
    setProducts(updatedProds);

    resetForm();
  };

  const handleDeleteProduct = async (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      await deleteProduct(id);
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleStatusChange = async (orderId: string, status: Order["order_status"]) => {
    await updateOrderStatus(orderId, status);
    // Refresh orders
    const allOrds = await getAllOrders();
    setOrders(allOrds);
  };

  const resetForm = () => {
    setEditingProductId(null);
    setShowAddForm(false);
    setProdName("");
    setProdPrice("");
    setProdSalePrice("");
    setProdImage("");
    setProdDesc("");
    setProdCategory("Protein");
    setProdStock("10");
  };

  const getStatusBg = (status: Order["order_status"]) => {
    switch (status) {
      case "pending": return "text-yellow-600 bg-yellow-50";
      case "processing": return "text-blue-600 bg-blue-50";
      case "shipped": return "text-purple-600 bg-purple-50";
      case "delivered": return "text-green-600 bg-green-50";
      case "cancelled": return "text-red-600 bg-red-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      
      {/* Top Admin Header bar */}
      <header className="bg-gray-900 text-white py-4 px-6 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <LogoSVG className="h-10 w-10 text-brand-red" />
          <div>
            <h1 className="text-lg font-black tracking-tight leading-none text-white">{siteConfig.name}</h1>
            <span className="text-[10px] font-black text-brand-red uppercase tracking-wider">Store Administration</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" />
            View Front Store
          </Link>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gray-800 hover:bg-gray-700 text-xs font-bold rounded-lg transition-colors border border-gray-750"
          >
            <LogOut className="h-4 w-4 text-brand-red" />
            Logout
          </button>
        </div>
      </header>

      {/* Main Panel Content */}
      {loading ? (
        <div className="flex-1 flex items-center justify-center">
          <span className="h-10 w-10 border-4 border-brand-red border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <main className="flex-grow max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Side Tabs navigation */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white p-4 rounded-3xl border border-gray-200 shadow-sm space-y-2">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest px-3 border-b border-gray-150 pb-2 mb-3">
                Navigation
              </h3>
              
              <button
                onClick={() => { setActiveTab("orders"); resetForm(); }}
                className={`flex w-full items-center gap-3 px-4 py-3 rounded-2xl text-sm font-extrabold transition-all ${
                  activeTab === "orders" 
                    ? "bg-brand-peach border border-brand-peach-dark text-brand-red" 
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <ClipboardList className="h-4 w-4 shrink-0" />
                Manage Orders ({orders.length})
              </button>

              <button
                onClick={() => setActiveTab("products")}
                className={`flex w-full items-center gap-3 px-4 py-3 rounded-2xl text-sm font-extrabold transition-all ${
                  activeTab === "products" 
                    ? "bg-brand-peach border border-brand-peach-dark text-brand-red" 
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Package className="h-4 w-4 shrink-0" />
                Manage Products ({products.length})
              </button>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-3.5 text-xs text-gray-500">
              <div className="flex gap-2 items-center text-green-700 font-extrabold">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                Secure Mode Active
              </div>
              <p className="leading-relaxed">
                You are currently running in **Demo Admin Mode**. Any changes made to the database are stored locally in your browser session. Seeding with default data happens automatically.
              </p>
            </div>
          </div>

          {/* Right Main Panel Details */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Tab: Orders Management */}
            {activeTab === "orders" && (
              <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-150 bg-gray-50/50">
                  <h2 className="text-xl font-black text-gray-800">Incoming Shop Orders</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Edit shipment tracking states and review transactions</p>
                </div>

                <div className="divide-y divide-gray-100 overflow-x-auto">
                  {orders.length === 0 ? (
                    <div className="p-10 text-center text-gray-400 font-bold">No orders recorded in system.</div>
                  ) : (
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-gray-50 text-gray-400 font-black uppercase tracking-wider border-b border-gray-100">
                          <th className="p-4">Order Ref / Customer</th>
                          <th className="p-4">Details</th>
                          <th className="p-4">Payment Method</th>
                          <th className="p-4">Delivery Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {orders.map((ord) => (
                          <tr key={ord.id} className="hover:bg-gray-50 transition-colors">
                            <td className="p-4 align-top">
                              <p className="font-extrabold text-gray-850 truncate max-w-[150px]">{ord.id}</p>
                              <p className="text-[10px] text-gray-400 mt-0.5">UID: {ord.user_id}</p>
                              <div className="mt-2 text-[10px] text-gray-500 leading-normal max-w-[200px]">
                                <span className="font-bold text-gray-700">Address:</span> <br />
                                {ord.shipping_address.street}, {ord.shipping_address.city}, {ord.shipping_address.state}
                              </div>
                            </td>
                            <td className="p-4 align-top">
                              <div className="space-y-1 max-w-[200px]">
                                {ord.items.map((it, idx) => (
                                  <div key={idx} className="flex justify-between gap-2">
                                    <span className="font-medium text-gray-700 truncate">{it.name}</span>
                                    <span className="text-gray-400 shrink-0 font-bold">x{it.quantity}</span>
                                  </div>
                                ))}
                              </div>
                              <p className="mt-2 font-black text-brand-red text-sm">Total: ₹{ord.total.toFixed(2)}</p>
                            </td>
                            <td className="p-4 align-top">
                              <span className="font-extrabold text-gray-800 uppercase bg-gray-100 px-2 py-0.5 rounded border border-gray-150">
                                {ord.payment_method}
                              </span>
                              <p className="text-[10px] text-gray-400 mt-1 capitalize font-bold">
                                Status: {ord.payment_status}
                              </p>
                            </td>
                            <td className="p-4 align-top">
                              <select
                                value={ord.order_status}
                                onChange={(e) => handleStatusChange(ord.id, e.target.value as any)}
                                className={`px-2.5 py-1.5 border border-gray-200 rounded-xl font-extrabold text-xs focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red ${getStatusBg(ord.order_status)}`}
                              >
                                <option value="pending">Pending</option>
                                <option value="processing">Processing</option>
                                <option value="shipped">Shipped</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}

            {/* Tab: Products Management */}
            {activeTab === "products" && (
              <div className="space-y-6">
                
                {/* Form to Add / Edit Product */}
                {showAddForm && (
                  <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-md space-y-4">
                    <div className="flex justify-between items-center border-b border-gray-50 pb-3">
                      <h3 className="text-base font-black text-gray-800">
                        {editingProductId ? "Modify Product Details" : "Create New Product"}
                      </h3>
                      <button 
                        onClick={resetForm}
                        className="h-8 w-8 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-100"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <form onSubmit={editingProductId ? handleUpdateProduct : handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-extrabold text-gray-700 mb-1">Product Title</label>
                        <input
                          type="text"
                          required
                          value={prodName}
                          onChange={(e) => setProdName(e.target.value)}
                          placeholder="e.g. Premium Protein Powder 1kg"
                          className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-gray-50 text-xs font-medium focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold text-gray-700 mb-1">Category</label>
                        <select
                          value={prodCategory}
                          onChange={(e) => setProdCategory(e.target.value as Category)}
                          className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-gray-50 text-xs font-medium focus:outline-none"
                        >
                          <option value="Protein">Protein</option>
                          <option value="Vitamins">Nutritions / Vitamins</option>
                          <option value="Creatine">Creatine</option>
                          <option value="Energy">Energy</option>
                          <option value="Accessories">Accessories</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-extrabold text-gray-700 mb-1">Price (₹)</label>
                          <input
                            type="number"
                            required
                            value={prodPrice}
                            onChange={(e) => setProdPrice(e.target.value)}
                            placeholder="2999"
                            className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-gray-50 text-xs font-medium focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-extrabold text-gray-700 mb-1">Sale Price (₹)</label>
                          <input
                            type="number"
                            value={prodSalePrice}
                            onChange={(e) => setProdSalePrice(e.target.value)}
                            placeholder="2499 (optional)"
                            className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-gray-50 text-xs font-medium focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-extrabold text-gray-700 mb-1">Stock Count</label>
                          <input
                            type="number"
                            required
                            value={prodStock}
                            onChange={(e) => setProdStock(e.target.value)}
                            placeholder="50"
                            className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-gray-50 text-xs font-medium focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-extrabold text-gray-700 mb-1">Image URL</label>
                          <input
                            type="text"
                            value={prodImage}
                            onChange={(e) => setProdImage(e.target.value)}
                            placeholder="Unsplash / storage URL"
                            className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-gray-50 text-xs font-medium focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-xs font-extrabold text-gray-700 mb-1">Description</label>
                        <textarea
                          rows={3}
                          value={prodDesc}
                          onChange={(e) => setProdDesc(e.target.value)}
                          placeholder="Write key benefits, ingredients, and specs..."
                          className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-gray-50 text-xs font-medium focus:outline-none resize-none"
                        />
                      </div>

                      <div className="md:col-span-2 pt-2 flex justify-end gap-3">
                        <button
                          type="button"
                          onClick={resetForm}
                          className="px-4 py-2 border border-gray-200 hover:bg-gray-50 font-bold text-xs rounded-xl"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="inline-flex items-center gap-1.5 px-5 py-2 bg-brand-red hover:bg-brand-red-dark text-white font-black text-xs rounded-xl shadow-md"
                        >
                          <Save className="h-4 w-4" />
                          {editingProductId ? "Update Product" : "Publish Product"}
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Products Grid / Actions list */}
                <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-gray-150 bg-gray-50/50 flex justify-between items-center">
                    <div>
                      <h2 className="text-xl font-black text-gray-800">Product Inventory</h2>
                      <p className="text-xs text-gray-400 mt-0.5">Manage details and publish new fitness supplements</p>
                    </div>
                    {!showAddForm && (
                      <button
                        onClick={() => { resetForm(); setShowAddForm(true); }}
                        className="inline-flex items-center gap-1.5 px-4 h-10 bg-brand-red hover:bg-brand-red-dark text-white text-xs font-black rounded-xl shadow-md"
                      >
                        <Plus className="h-4 w-4" />
                        Add Product
                      </button>
                    )}
                  </div>

                  <div className="divide-y divide-gray-100 overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-gray-50 text-gray-400 font-black uppercase tracking-wider border-b border-gray-100">
                          <th className="p-4">Item</th>
                          <th className="p-4">Category</th>
                          <th className="p-4">Price / Sale Price</th>
                          <th className="p-4 text-center">Stock</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {products.map((prod) => (
                          <tr key={prod.id} className="hover:bg-gray-50 transition-colors">
                            <td className="p-4">
                              <div className="flex gap-3 items-center">
                                <div className="h-10 w-10 bg-gray-55 border border-gray-100 rounded-lg flex items-center justify-center p-1 overflow-hidden shrink-0">
                                  <img src={prod.image} alt={prod.name} className="object-contain h-full w-full" />
                                </div>
                                <div>
                                  <p className="font-extrabold text-gray-800 max-w-[200px] truncate">{prod.name}</p>
                                  <p className="text-[9px] text-gray-400 mt-0.5">ID: {prod.id}</p>
                                </div>
                              </div>
                            </td>
                            <td className="p-4">
                              <span className="font-bold text-gray-500 capitalize">{prod.category}</span>
                            </td>
                            <td className="p-4">
                              <span className="font-black text-gray-800">₹{prod.price.toFixed(2)}</span>
                              {prod.salePrice && (
                                <span className="text-[10px] text-gray-400 line-through block mt-0.5">
                                  ₹{prod.salePrice.toFixed(2)}
                                </span>
                              )}
                            </td>
                            <td className="p-4 text-center">
                              <span className={`font-extrabold px-2 py-0.5 rounded-lg text-xs ${
                                (prod.stock || 0) < 5 ? "bg-red-50 text-red-600" : "bg-green-50 text-green-700"
                              }`}>
                                {prod.stock || 0} left
                              </span>
                            </td>
                            <td className="p-4 text-right space-x-2">
                              <button
                                onClick={() => handleEditClick(prod)}
                                className="inline-flex h-8 w-8 items-center justify-center bg-gray-50 hover:bg-gray-100 border border-gray-150 rounded-lg text-gray-600 hover:text-brand-red transition-colors"
                                title="Edit Product"
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(prod.id)}
                                className="inline-flex h-8 w-8 items-center justify-center bg-gray-50 hover:bg-gray-100 border border-gray-150 rounded-lg text-gray-600 hover:text-red-600 transition-colors"
                                title="Delete Product"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

          </div>

        </main>
      )}

    </div>
  );
}
