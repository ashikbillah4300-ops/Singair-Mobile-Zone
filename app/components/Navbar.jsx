"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import {
  ShoppingBag,
  Heart,
  Search,
  User,
  Menu,
  X,
  LogOut,
  Home,
  LayoutGrid,
  Gift,
  Zap,
  PackageCheck,
} from "lucide-react";
import CartDrawer from "./CartDrawer";
import { useCategories } from "../context/CategoryContext";

export default function Navbar() {
  const { cartCount, cart, loading, updateQuantity, removeFromCart, clearCart } = useCart();
  const { user, loading: authLoading, logout } = useAuth();
  const { isSidebarOpen, toggleSidebar } = useCategories();
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    if (cartOpen || isSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [cartOpen, isSidebarOpen]);

  const handleLogout = async () => {
    await logout();
    window.location.href = "/";
  };

  const navLinks = [
    { href: "/", label: "হোম" },
    { href: "/shop", label: "সকল পণ্য" },
    { href: "/category/smartphones", label: "স্মার্টফোন" },
    { href: "/category/feature-phones", label: "বাটন ফোন" },
    { href: "/category/earbuds-audio", label: "ইয়ারবাডস ও অডিও" },
    { href: "/category/smartwatches", label: "স্মার্টওয়াচ" },
    { href: "/category/chargers-cables", label: "চার্জার ও ক্যাবল" },
    { href: "/category/power-banks", label: "পাওয়ার ব্যাংক" },
    { href: "/category/phone-cases-glass", label: "কভার ও গ্লাস" },
    { href: "/category/mobile-accessories", label: "এক্সেসরিজ" },
  ];

  return (
    <>
      {/* ── Desktop Star Tech-Style Dark Navy Header ────────────────── */}
      <header className="hidden md:block sticky top-0 z-50 bg-[#081621] text-white shadow-md">
        <div className="max-w-[1320px] mx-auto px-4">
          <div className="flex items-center justify-between h-[72px] gap-5">
            {/* Brand Logo */}
            <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 group">
              <img
                src="/singair-mobile-zone-logo.png"
                alt="Singair Mobile Zone"
                className="h-10 w-auto object-contain rounded bg-white/95 p-0.5 transition-transform group-hover:scale-105"
              />
              <div className="leading-tight">
                <span className="block text-base font-extrabold tracking-tight text-white">
                  Singair Mobile Zone
                </span>
                <span className="block text-[10px] text-[#EF4A23] font-semibold tracking-wider uppercase">
                  সিঙ্গাইর মোবাইল জোন
                </span>
              </div>
            </Link>

            {/* Star Tech Clean White Search Bar */}
            <div className="flex-1 max-w-xl">
              <form action="/search" method="GET" className="relative flex items-center">
                <input
                  type="text"
                  name="q"
                  placeholder="Search... (iPhone, Samsung, Earbuds, Charger খুঁজুন)"
                  className="w-full h-10 pl-4 pr-11 text-sm rounded bg-white text-[#111111] placeholder-[#666666] focus:outline-none focus:ring-2 focus:ring-[#EF4A23]"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="absolute right-0 top-0 h-10 w-10 flex items-center justify-center text-[#081621] hover:text-[#EF4A23] transition-colors"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Star Tech Right Action Items */}
            <div className="flex items-center gap-4 lg:gap-5 flex-shrink-0">
              {/* Offers */}
              <Link href="/shop" className="flex items-center gap-2 group">
                <Gift className="w-5 h-5 text-[#EF4A23] group-hover:scale-110 transition-transform" />
                <div className="leading-tight hidden lg:block">
                  <span className="block text-xs font-bold text-white group-hover:text-[#EF4A23] transition-colors">
                    Offers
                  </span>
                  <span className="block text-[10px] text-gray-400">বিশেষ ছাড়</span>
                </div>
              </Link>

              {/* Hot Deals / Categories */}
              <Link href="/categories" className="flex items-center gap-2 group">
                <Zap className="w-5 h-5 text-[#EF4A23] group-hover:scale-110 transition-transform" />
                <div className="leading-tight hidden lg:block">
                  <span className="block text-xs font-bold text-white group-hover:text-[#EF4A23] transition-colors">
                    Collections
                  </span>
                  <span className="block text-[10px] text-gray-400">সকল ক্যাটাগরি</span>
                </div>
              </Link>

              {/* Wishlist */}
              <Link href="/wishlist" className="flex items-center gap-2 group" title="উইশলিস্ট">
                <Heart className="w-5 h-5 text-[#EF4A23] group-hover:scale-110 transition-transform" />
                <div className="leading-tight hidden xl:block">
                  <span className="block text-xs font-bold text-white group-hover:text-[#EF4A23] transition-colors">
                    Wishlist
                  </span>
                  <span className="block text-[10px] text-gray-400">পছন্দের পণ্য</span>
                </div>
              </Link>

              {/* Account */}
              {!authLoading &&
                (user ? (
                  <div className="flex items-center gap-2">
                    <Link href="/profile" className="flex items-center gap-2 group">
                      <User className="w-5 h-5 text-[#EF4A23]" />
                      <div className="leading-tight">
                        <span className="block text-xs font-bold text-white group-hover:text-[#EF4A23]">
                          {user.name?.split(" ")[0] || "Account"}
                        </span>
                        <span className="block text-[10px] text-gray-400">প্রোফাইল</span>
                      </div>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="p-1.5 rounded bg-white/10 hover:bg-[#EF4A23] text-white transition-colors"
                      title="লগআউট"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <Link href="/login" className="flex items-center gap-2 group">
                    <User className="w-5 h-5 text-[#EF4A23]" />
                    <div className="leading-tight">
                      <span className="block text-xs font-bold text-white group-hover:text-[#EF4A23] transition-colors">
                        Account
                      </span>
                      <span className="block text-[10px] text-gray-400">লগইন / রেজিস্টার</span>
                    </div>
                  </Link>
                ))}

              {/* Cart */}
              <button
                onClick={() => setCartOpen(true)}
                className="relative flex items-center gap-2 group"
                title="শপিং কার্ট"
              >
                <div className="relative">
                  <ShoppingBag className="w-5 h-5 text-[#EF4A23] group-hover:scale-110 transition-transform" />
                  <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 bg-[#EF4A23] text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                </div>
                <div className="leading-tight hidden lg:block text-left">
                  <span className="block text-xs font-bold text-white group-hover:text-[#EF4A23] transition-colors">
                    Cart
                  </span>
                  <span className="block text-[10px] text-gray-400">ব্যাগ দেখুন</span>
                </div>
              </button>

              {/* Star Tech Signature Gradient Action Button */}
              <Link
                href="/orders"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-bold text-white shadow-sm transition-all hover:opacity-90"
                style={{
                  background: "linear-gradient(90deg, #3749BB 0%, #0E7490 50%, #EF4A23 100%)",
                }}
              >
                <PackageCheck className="w-4 h-4" />
                <span>অর্ডার ট্র্যাক</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ── Star Tech White Category Navigation Strip ───────────────── */}
        <nav className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-[1320px] mx-auto px-4">
            <ul className="flex items-center justify-between gap-1 overflow-x-auto no-scrollbar py-2.5">
              {navLinks.map((link) => (
                <li key={link.href} className="flex-shrink-0">
                  <Link
                    href={link.href}
                    className="px-2.5 py-1.5 text-[13px] font-semibold text-[#111111] hover:text-[#EF4A23] transition-colors whitespace-nowrap block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      {/* ── Mobile Top Bar (Star Tech Dark Navy) ────────────────────── */}
      <div className="md:hidden sticky top-0 z-50 bg-[#081621] text-white shadow-md">
        <div className="flex items-center justify-between px-3 py-2.5">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded hover:bg-white/10 transition-colors"
            aria-label="ক্যাটাগরি মেনু"
          >
            <Menu className="w-5 h-5 text-white" />
          </button>

          <Link href="/" className="flex items-center gap-2">
            <img
              src="/singair-mobile-zone-logo.png"
              alt="Singair Mobile Zone"
              className="h-7 w-auto object-contain rounded bg-white p-0.5"
            />
            <span className="text-sm font-bold text-white whitespace-nowrap">
              Singair Mobile Zone
            </span>
          </Link>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded hover:bg-white/10 transition-colors"
              aria-label="Search"
            >
              {searchOpen ? (
                <X className="w-5 h-5 text-[#EF4A23]" />
              ) : (
                <Search className="w-5 h-5 text-white" />
              )}
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 rounded hover:bg-white/10 transition-colors"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5 text-white" />
              {cartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-[#EF4A23] text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Expandable Search */}
        {searchOpen && (
          <div className="px-3 pb-3">
            <form action="/search" method="GET" className="relative flex">
              <input
                type="text"
                name="q"
                placeholder="iPhone, Samsung, Charger, Earbuds খুঁজুন..."
                className="w-full h-9 pl-3 pr-16 text-sm rounded bg-white text-[#111111] focus:outline-none"
                autoFocus
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-9 px-3 rounded-r text-xs font-bold text-white bg-[#EF4A23]"
              >
                খুঁজুন
              </button>
            </form>
          </div>
        )}
      </div>

      {/* ── Mobile Bottom Navigation Bar ────────────────────────────── */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#081621] border-t border-white/10 shadow-[0_-4px_20px_rgba(8,22,33,0.35)]"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div className="flex items-center justify-around py-2 px-1 max-w-md mx-auto">
          <Link
            href="/"
            className="flex flex-col items-center justify-center flex-1 py-1 text-gray-300 hover:text-[#EF4A23]"
          >
            <Home className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-semibold">হোম</span>
          </Link>

          <Link
            href="/shop"
            className="flex flex-col items-center justify-center flex-1 py-1 text-gray-300 hover:text-[#EF4A23]"
          >
            <LayoutGrid className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-semibold">সকল পণ্য</span>
          </Link>

          <div className="flex-1 flex justify-center -mt-6">
            <button
              onClick={() => setCartOpen(true)}
              className="relative w-13 h-13 p-3.5 rounded-full flex items-center justify-center bg-[#EF4A23] border-4 border-[#081621] shadow-lg active:scale-95 transition-transform"
              aria-label="Open Cart"
            >
              <ShoppingBag className="w-5 h-5 text-white" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#3749BB] text-white text-[10px] rounded-full flex items-center justify-center font-bold border border-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          <Link
            href="/wishlist"
            className="flex flex-col items-center justify-center flex-1 py-1 text-gray-300 hover:text-[#EF4A23]"
          >
            <Heart className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-semibold">উইশলিস্ট</span>
          </Link>

          <Link
            href={user ? "/profile" : "/login"}
            className="flex flex-col items-center justify-center flex-1 py-1 text-gray-300 hover:text-[#EF4A23]"
          >
            <User className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-semibold">{user ? "প্রোফাইল" : "লগইন"}</span>
          </Link>
        </div>
      </div>

      {/* Cart Drawer */}
      <CartDrawer
        key={`cart-${cartCount}`}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        loading={loading}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
      />
    </>
  );
}
