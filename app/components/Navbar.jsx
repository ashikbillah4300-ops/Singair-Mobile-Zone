"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import {
  ShoppingBag,
  Search,
  User,
  Menu,
  X,
  LogOut,
  Home,
  LayoutGrid,
} from "lucide-react";
import CartDrawer from "./CartDrawer";
import GoogleSignInButton from "./GoogleSignInButton";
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
    { href: "/", label: "Home" },
    { href: "/shop", label: "All Products" },
    { href: "/search?q=Samsung", label: "Samsung" },
    { href: "/search?q=Honor", label: "Honor" },
    { href: "/category/smartphones", label: "Smartphones" },
    { href: "/category/feature-phones", label: "Button Phones" },
    { href: "/category/earbuds-audio", label: "Earbuds & Audio" },
    { href: "/category/smartwatches", label: "Smartwatches" },
    { href: "/category/chargers-cables", label: "Chargers & Cables" },
    { href: "/category/power-banks", label: "Power Banks" },
    { href: "/category/phone-cases-glass", label: "Cases & Glass" },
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
                  Official Phone Store
                </span>
              </div>
            </Link>

            {/* Clean White Search Bar */}
            <div className="flex-1 max-w-xl">
              <form action="/search" method="GET" className="relative flex items-center">
                <input
                  type="text"
                  name="q"
                  placeholder="Search Samsung, Honor, iPhone, Earbuds, Charger..."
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

            {/* Right Action Items: Only Google Login + Cart */}
            <div className="flex items-center gap-4 flex-shrink-0">
              {/* Cart */}
              <button
                onClick={() => setCartOpen(true)}
                className="relative flex items-center gap-2 px-3 py-2 rounded hover:bg-white/10 transition-colors group"
                title="Shopping Cart"
              >
                <div className="relative">
                  <ShoppingBag className="w-5 h-5 text-[#EF4A23] group-hover:scale-110 transition-transform" />
                  <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 bg-[#EF4A23] text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                </div>
                <div className="leading-tight text-left">
                  <span className="block text-xs font-bold text-white group-hover:text-[#EF4A23] transition-colors">
                    Cart
                  </span>
                  <span className="block text-[10px] text-gray-400">View Bag</span>
                </div>
              </button>

              {/* Google Login / Logged-In User */}
              {!authLoading &&
                (user ? (
                  <div className="flex items-center gap-2">
                    <Link
                      href="/profile"
                      className="flex items-center gap-2 px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      {user.avatar ? (
                        <img
                          src={user.avatar}
                          alt={user.name || "User"}
                          className="w-6 h-6 rounded-full object-cover border border-[#EF4A23]"
                        />
                      ) : (
                        <User className="w-4 h-4 text-[#EF4A23]" />
                      )}
                      <span className="text-xs font-bold text-white whitespace-nowrap">
                        {user.name?.split(" ")[0] || "Account"}
                      </span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="p-2 rounded bg-white/10 hover:bg-[#EF4A23] text-white transition-colors"
                      title="Logout"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <GoogleSignInButton compact label="Google Login" />
                ))}
            </div>
          </div>
        </div>

        {/* ── White Category Navigation Strip ───────────────────────── */}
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

      {/* ── Mobile Top Bar ──────────────────────────────────────────── */}
      <div className="md:hidden sticky top-0 z-50 bg-[#081621] text-white shadow-md">
        <div className="flex items-center justify-between px-3 py-2.5">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded hover:bg-white/10 transition-colors"
            aria-label="Category Menu"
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

          <div className="flex items-center gap-1.5">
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

        {searchOpen && (
          <div className="px-3 pb-3">
            <form action="/search" method="GET" className="relative flex">
              <input
                type="text"
                name="q"
                placeholder="Search Samsung, Honor, iPhone..."
                className="w-full h-9 pl-3 pr-16 text-sm rounded bg-white text-[#111111] focus:outline-none"
                autoFocus
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-9 px-3 rounded-r text-xs font-bold text-white bg-[#EF4A23]"
              >
                Search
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
            <span className="text-[10px] font-semibold">Home</span>
          </Link>

          <Link
            href="/shop"
            className="flex flex-col items-center justify-center flex-1 py-1 text-gray-300 hover:text-[#EF4A23]"
          >
            <LayoutGrid className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-semibold">Shop</span>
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
            href={user ? "/profile" : "/login"}
            className="flex flex-col items-center justify-center flex-1 py-1 text-gray-300 hover:text-[#EF4A23]"
          >
            <User className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-semibold">{user ? "Profile" : "Google Login"}</span>
          </Link>
        </div>
      </div>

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
