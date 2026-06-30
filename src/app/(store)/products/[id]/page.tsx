"use client";

import React, { useState, useEffect, use } from "react";
import { Product } from "@/types/product";
import { ProductReview } from "@/types/review";
import { getProductById, getAllProducts } from "@/lib/productService";
import { useCart } from "@/context/CartContext";
import { 
  Star, 
  ShoppingCart, 
  ChevronRight, 
  Truck, 
  ShieldCheck, 
  RefreshCw, 
  Plus, 
  Minus, 
  Send,
  UserCheck
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { siteConfig } from "@/config/site";

// Helper to manage reviews per product in LocalStorage
const getProductReviews = (productId: string): ProductReview[] => {
  if (typeof window === "undefined") return [];
  const storageKey = `${siteConfig.shortName.toLowerCase().replace(/\s+/g, "_")}_reviews_${productId}`;
  const local = localStorage.getItem(storageKey);
  if (local) return JSON.parse(local);

  // Seed default reviews for demo/production feel
  const defaultReviews: ProductReview[] = [
    {
      id: `rev-${productId}-1`,
      user_id: "user-01",
      user_name: "Demo Customer 1",
      product_id: productId,
      rating: 5,
      comment: `Absolutely genuine product. Verified the import seal on the package. Delivery to ${siteConfig.city} was completed within 24 hours. Highly recommended!`,
      created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: `rev-${productId}-2`,
      user_id: "user-02",
      user_name: "Demo Customer 2",
      product_id: productId,
      rating: 4,
      comment: "Mixability is superb and flavor tastes premium. No bloating issues. Very fast delivery and excellent customer support on WhatsApp.",
      created_at: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    }
  ];
  localStorage.setItem(storageKey, JSON.stringify(defaultReviews));
  return defaultReviews;
};

const saveProductReview = (productId: string, review: ProductReview) => {
  if (typeof window === "undefined") return;
  const current = getProductReviews(productId);
  const updated = [review, ...current];
  const storageKey = `${siteConfig.shortName.toLowerCase().replace(/\s+/g, "_")}_reviews_${productId}`;
  localStorage.setItem(storageKey, JSON.stringify(updated));
};

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart, setIsCartOpen } = useCart();

  // Review states
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Load data
  useEffect(() => {
    async function loadProductData() {
      setLoading(true);
      const prod = await getProductById(id);
      if (prod) {
        setProduct(prod);
        
        // Load reviews
        setReviews(getProductReviews(id));

        // Load related items
        const allProds = await getAllProducts();
        const related = allProds
          .filter((p) => p.category === prod.category && p.id !== prod.id)
          .slice(0, 4);
        setRelatedProducts(related);
      }
      setLoading(false);
    }
    loadProductData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <span className="h-10 w-10 border-4 border-brand-red border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-bold text-gray-500">Loading supplement profile...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-24 text-center max-w-md mx-auto px-4">
        <span className="text-6xl">⚠️</span>
        <h2 className="text-2xl font-black text-gray-800 mt-4">Supplement Not Found</h2>
        <p className="text-gray-500 mt-2">The product you are looking for does not exist or may have been discontinued.</p>
        <Link 
          href="/products"
          className="mt-6 inline-block px-6 py-2.5 bg-brand-red text-white font-bold rounded-xl"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    router.push("/checkout");
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) return;

    const newReview: ProductReview = {
      id: `rev-${id}-${Date.now()}`,
      user_id: `user-${Date.now()}`,
      user_name: reviewName,
      product_id: id,
      rating: reviewRating,
      comment: reviewComment,
      created_at: new Date().toISOString()
    };

    saveProductReview(id, newReview);
    setReviews(prev => [newReview, ...prev]);

    // Reset form
    setReviewName("");
    setReviewComment("");
    setReviewRating(5);
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 5000);
  };

  // Savings math
  const savings = product.salePrice ? product.salePrice - product.price : 0;
  const savingsPercent = product.salePrice ? Math.round((savings / product.salePrice) * 100) : 0;

  // Calculate review average dynamically
  const totalReviewsCount = reviews.length;
  const averageRating = totalReviewsCount > 0 
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviewsCount).toFixed(1)
    : (product.rating || 4.5).toFixed(1);

  return (
    <div className="pb-16 bg-[#fafafa]">
      
      {/* Breadcrumb path */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400">
          <Link href="/" className="hover:text-brand-red">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/products" className="hover:text-brand-red">Products</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-gray-600 line-clamp-1">{product.name}</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Info Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm">
          
          {/* Left Column: Image Container */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="relative h-64 sm:h-96 w-full bg-[#fafafa] border border-gray-100 rounded-2xl overflow-hidden flex items-center justify-center p-6 group">
              {product.onSale && savingsPercent > 0 && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-brand-red text-white text-xs font-black rounded-lg uppercase tracking-wider z-10 shadow-md transform -rotate-2">
                  {savingsPercent}% OFF
                </span>
              )}
              <img 
                src={product.image} 
                alt={product.name} 
                className="h-full w-full max-h-80 object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right Column: Descriptions & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            
            {/* Main Info */}
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-brand-peach border border-brand-peach-dark text-brand-red text-xs font-black uppercase tracking-wider">
                {product.category}
              </span>
              
              <h1 className="text-2xl sm:text-3xl font-black text-gray-800 tracking-tight leading-snug">
                {product.name}
              </h1>

              {/* Rating header */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-4.5 w-4.5 ${
                        i < Math.round(Number(averageRating))
                          ? "fill-yellow-400 stroke-yellow-400" 
                          : "text-gray-200"
                      }`} 
                    />
                  ))}
                </div>
                <span className="text-sm font-extrabold text-gray-700">{averageRating}</span>
                <span className="text-xs text-gray-400 font-bold">({totalReviewsCount} customer reviews)</span>
              </div>

              {/* Price Details */}
              <div className="py-4 border-y border-gray-100 flex items-baseline gap-3">
                <span className="text-3xl font-black text-gray-905">
                  ₹{product.price.toFixed(0)}
                </span>
                {product.salePrice && (
                  <>
                    <span className="text-base text-gray-450 line-through">
                      ₹{product.salePrice.toFixed(0)}
                    </span>
                    <span className="text-xs font-black text-green-600 bg-green-50 px-2.5 py-1 rounded-lg">
                      Save ₹{savings.toFixed(0)}
                    </span>
                  </>
                )}
              </div>

              {/* Short description */}
              <p className="text-sm text-gray-500 font-medium leading-relaxed">
                {product.description || "No description provided for this premium sports supplement."}
              </p>

              {/* Product trust tags */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 text-xs font-extrabold text-gray-650">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <ShieldCheck className="h-5 w-5 text-brand-red" />
                  <span>100% Genuine Seal</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <Truck className="h-5 w-5 text-brand-red" />
                  <span>Fast Delivery India</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <RefreshCw className="h-5 w-5 text-brand-red" />
                  <span>Easy Return Window</span>
                </div>
              </div>
            </div>

            {/* Actions (Add to Cart / Buy Now) */}
            <div className="pt-6 border-t border-gray-100 space-y-4">
              
              <div className="flex items-center gap-4">
                <span className="text-sm font-extrabold text-gray-700">Quantity:</span>
                
                {/* Quantity Toggle */}
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
                  <button 
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="p-3 text-gray-500 hover:bg-gray-100 transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-4 text-sm font-black text-gray-800">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(prev => prev + 1)}
                    className="p-3 text-gray-500 hover:bg-gray-100 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {/* Stock indicator */}
                <span className="text-xs font-bold text-gray-400">
                  {product.stock ? `${product.stock} items left in stock` : "In Stock"}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 h-12 bg-white border-2 border-brand-red text-brand-red hover:bg-brand-peach transition-all font-black text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </button>
                
                <button
                  onClick={handleBuyNow}
                  className="flex-1 h-12 bg-brand-red hover:bg-brand-red-dark text-white transition-all font-black text-sm rounded-xl flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  Buy Now
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Dynamic Reviews & Related Items Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12">
          
          {/* Reviews Panel (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm space-y-6">
              <h2 className="text-xl sm:text-2xl font-black text-gray-850 border-b border-gray-50 pb-4">
                Customer Reviews ({totalReviewsCount})
              </h2>

              {/* Write Review Form */}
              <form onSubmit={handleAddReview} className="space-y-4 bg-gray-50 p-4 sm:p-5 rounded-2xl border border-gray-100">
                <div className="flex items-center gap-1">
                  <UserCheck className="h-4.5 w-4.5 text-brand-red" />
                  <span className="font-extrabold text-sm text-gray-800">Add Your Review</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold text-gray-600 mb-1">Your Name</label>
                    <input 
                      type="text" 
                      required
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold text-gray-600 mb-1">Rating</label>
                    <div className="flex items-center gap-1 py-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="focus:outline-none"
                        >
                          <Star 
                            className={`h-6 w-6 transition-all ${
                              star <= reviewRating 
                                ? "fill-yellow-400 stroke-yellow-400 scale-105" 
                                : "text-gray-200"
                            }`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-gray-600 mb-1">Your Comment</label>
                  <textarea 
                    rows={3}
                    required
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share your experience with this supplement..."
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium resize-none focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-brand-red text-white hover:bg-brand-red-dark text-xs font-black rounded-xl inline-flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <Send className="h-3.5 w-3.5" />
                  Submit Review
                </button>

                {reviewSuccess && (
                  <div className="p-3 rounded-lg bg-green-50 text-green-700 text-xs font-bold border border-green-250 animate-pulse">
                    Thank you! Your review has been added.
                  </div>
                )}
              </form>

              {/* Reviews List */}
              <div className="space-y-5 pt-4">
                {reviews.length === 0 ? (
                  <p className="text-gray-400 text-sm italic">No reviews yet. Be the first to review this product!</p>
                ) : (
                  reviews.map((rev) => (
                    <div key={rev.id} className="pb-5 border-b border-gray-100 last:border-b-0 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          {/* Avatar Circle */}
                          <div className="h-9 w-9 rounded-full bg-brand-peach border border-brand-peach-dark flex items-center justify-center text-brand-red text-sm font-black uppercase">
                            {rev.user_name ? rev.user_name.substring(0, 2) : "G"}
                          </div>
                          <div>
                            <p className="font-extrabold text-sm text-gray-800 leading-none">{rev.user_name || "Guest User"}</p>
                            <span className="text-[10px] text-gray-400 font-bold">
                              {rev.created_at ? new Date(rev.created_at).toLocaleDateString() : "Just now"}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-3.5 w-3.5 ${
                                i < rev.rating 
                                  ? "fill-yellow-400 stroke-yellow-400" 
                                  : "text-gray-200"
                              }`} 
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 font-medium pl-11 leading-relaxed">
                        {rev.comment}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

          {/* Related / Sidebar (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-150 shadow-sm space-y-4">
              <h3 className="font-black text-gray-805 text-base border-b border-gray-50 pb-3">
                Related Supplements
              </h3>

              {relatedProducts.length === 0 ? (
                <p className="text-gray-400 text-xs italic">No related products in this category.</p>
              ) : (
                <div className="space-y-4">
                  {relatedProducts.map((rel) => (
                    <Link 
                      key={rel.id}
                      href={`/products/${rel.id}`}
                      className="flex gap-3 items-center group p-2 hover:bg-gray-50 rounded-xl transition-all"
                    >
                      <div className="h-16 w-16 bg-gray-50 rounded-lg flex items-center justify-center p-1 border border-gray-100 shrink-0">
                        <img 
                          src={rel.image} 
                          alt={rel.name} 
                          className="h-full w-full object-contain mix-blend-multiply"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-gray-700 line-clamp-2 group-hover:text-brand-red transition-colors">
                          {rel.name}
                        </h4>
                        <span className="text-xs font-black text-gray-900 mt-1 block">
                          ₹{rel.price.toFixed(0)}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
