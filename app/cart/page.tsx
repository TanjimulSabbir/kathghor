"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  MessageCircle, 
  Truck, 
  ShieldCheck,
  Tag
} from "lucide-react";

// Sample mock data for cart items (including standard and custom items)
const INITIAL_CART_ITEMS = [
  {
    id: "1",
    sku: "KG-CST01",
    name: "Made-to-Order — Any Size",
    productType: "Custom Furniture",
    image: "https://images.unsplash.com/photo-1779031242515-205111711b23?auto=format&fit=crop&w=800&q=80",
    price: null, // Custom Item
    isCustom: true,
    quantity: 1,
    selectedFinish: "Teak Polish",
  },
  {
    id: "2",
    sku: "KG-TBL09",
    name: "Minimalist Solid Wood Dining Table",
    productType: "Dining",
    image: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=800&q=80",
    price: 32500,
    isCustom: false,
    quantity: 1,
    selectedFinish: "Natural Oak",
  },
];

export default function CartPage() {
  const [items, setItems] = useState(INITIAL_CART_ITEMS);
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);

  // Handlers
  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Calculations
  const subtotal = items.reduce((acc, item) => {
    return acc + (item.price ? item.price * item.quantity : 0);
  }, 0);

  const hasCustomItems = items.some((item) => item.isCustom);
  const shippingFee = 0; // Free delivery in Dhaka
  const total = Math.max(0, subtotal - discount + shippingFee);

  if (items.length === 0) {
    return (
      <div className="bg-bg min-h-[70vh] flex items-center justify-center px-4 py-16">
        <div className="text-center max-w-md animate-reveal">
          <div className="w-20 h-20 bg-line/50 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-ink-soft" />
          </div>
          <h1 className="font-display text-3xl font-bold text-ink mb-3">
            Your Cart is Empty
          </h1>
          <p className="text-ink-soft text-sm mb-8 leading-relaxed">
            Looks like you haven't added any handcrafted furniture to your cart yet. Explore our collection or request a custom order!
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-deep text-white font-medium px-8 py-3.5 rounded-pill shadow-card transition-all"
          >
            Start Shopping
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-bg min-h-screen py-8 lg:py-12">
      <div className="max-w-site mx-auto px-4 sm:px-6">
        
        {/* Page Title */}
        <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-line">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            Shopping Cart
          </h1>
          <span className="text-sm font-medium text-ink-soft">
            {items.length} {items.length === 1 ? "Item" : "Items"}
          </span>
        </div>

        {/* Free Shipping Highlight Banner */}
        <div className="mb-8 p-4 bg-white rounded-card border border-line shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center shrink-0">
            <Truck className="w-5 h-5 text-sage" />
          </div>
          <div className="flex-1 text-xs sm:text-sm">
            <span className="font-semibold text-ink">Free Delivery Unlocked!</span>
            <p className="text-ink-soft">You qualify for free delivery anywhere within Dhaka city.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* LEFT: Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-card p-4 sm:p-5 border border-line shadow-card flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 relative transition-all"
              >
                {/* Product Image */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-pill overflow-hidden bg-bg shrink-0 border border-line">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 w-full">
                  <div className="flex justify-between items-start gap-2 mb-1">
                    <div>
                      <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">
                        {item.productType}
                      </span>
                      <h3 className="font-display text-base sm:text-lg font-bold text-ink truncate">
                        {item.name}
                      </h3>
                    </div>

                    {/* Delete Button */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-ink-soft hover:text-sale p-1 transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Attributes */}
                  <div className="text-xs text-ink-soft space-y-1 mb-3">
                    <p>Finish: <span className="text-ink font-medium">{item.selectedFinish}</span></p>
                    <p>SKU: <span className="text-ink-soft">{item.sku}</span></p>
                  </div>

                  {/* Price & Quantity Controls */}
                  <div className="flex items-center justify-between pt-2 border-t border-line/60">
                    
                    {/* Price Tag */}
                    <div>
                      {item.isCustom ? (
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-whatsapp-deep bg-whatsapp/10 px-2.5 py-1 rounded-pill">
                          <MessageCircle className="w-3.5 h-3.5" />
                          Quote Required
                        </div>
                      ) : (
                        <div className="text-ink font-bold text-base sm:text-lg">
                          ৳{(item.price! * item.quantity).toLocaleString()}
                          {item.quantity > 1 && (
                            <span className="text-xs text-ink-soft font-normal ml-1">
                              (৳{item.price?.toLocaleString()} each)
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Quantity Stepper */}
                    <div className="flex items-center border border-line rounded-pill bg-bg">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1.5 sm:p-2 text-ink-soft hover:text-ink transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs sm:text-sm font-semibold text-ink">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1.5 sm:p-2 text-ink-soft hover:text-ink transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            ))}

            {/* Back to Shop Link */}
            <div className="pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-ink-soft hover:text-ink transition-colors"
              >
                ← Continue Browsing Collection
              </Link>
            </div>
          </div>

          {/* RIGHT: Order Summary */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-card p-6 border border-line shadow-panel sticky top-24">
              <h2 className="font-display text-lg font-bold text-ink mb-5 pb-3 border-b border-line">
                Order Summary
              </h2>

              {/* Promo Code Input */}
              <div className="mb-6">
                <label className="block text-xs font-medium text-ink-soft mb-2">
                  Have a Coupon Code?
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 text-ink-soft absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Promo Code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="w-full bg-bg border border-line rounded-pill pl-9 pr-3 py-2 text-xs text-ink focus:outline-none focus:border-primary"
                    />
                  </div>
                  <button className="bg-ink hover:bg-ink-soft text-white text-xs font-medium px-4 py-2 rounded-pill transition-colors">
                    Apply
                  </button>
                </div>
              </div>

              {/* Calculation Breakdown */}
              <div className="space-y-3 text-sm border-b border-line pb-4 mb-4">
                <div className="flex justify-between text-ink-soft">
                  <span>Standard Subtotal</span>
                  <span className="font-medium text-ink">৳{subtotal.toLocaleString()}</span>
                </div>

                {hasCustomItems && (
                  <div className="flex justify-between text-xs text-amber-700 bg-amber-50 p-2 rounded-pill">
                    <span>Custom Items</span>
                    <span className="font-semibold">Pending Quote</span>
                  </div>
                )}

                <div className="flex justify-between text-ink-soft">
                  <span>Estimated Shipping</span>
                  <span className="font-medium text-sage">FREE (Dhaka)</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-sale font-medium">
                    <span>Discount</span>
                    <span>-৳{discount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              {/* Total Row */}
              <div className="flex justify-between items-baseline mb-6">
                <span className="font-display font-bold text-ink text-base">
                  Estimated Total
                </span>
                <div className="text-right">
                  <span className="font-display font-bold text-xl text-primary block">
                    ৳{total.toLocaleString()}
                  </span>
                  {hasCustomItems && (
                    <span className="text-[10px] text-ink-soft">
                      + Custom item quote
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                {/* Standard Checkout */}
                <button className="w-full bg-primary hover:bg-primary-deep text-white font-medium py-3.5 px-4 rounded-pill shadow-card transition-all flex items-center justify-center gap-2 text-sm">
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* WhatsApp Order Alternative */}
                <button className="w-full bg-whatsapp hover:bg-whatsapp-deep text-white font-medium py-3 px-4 rounded-pill shadow-wa transition-all flex items-center justify-center gap-2 text-sm">
                  <MessageCircle className="w-4.5 h-4.5 fill-current" />
                  <span>Order via WhatsApp</span>
                </button>
              </div>

              {/* Guarantees */}
              <div className="mt-6 pt-4 border-t border-line space-y-2 text-[11px] text-ink-soft">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-sage shrink-0" />
                  <span>Handcrafted Quality Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-sage shrink-0" />
                  <span>Free in-home measurement inside Dhaka</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}