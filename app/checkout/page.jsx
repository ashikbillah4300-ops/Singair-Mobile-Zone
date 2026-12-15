'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import {
  CheckCircle,
  Truck,
  ShieldCheck,
  ArrowLeft,
  Lock,
  Banknote,
} from 'lucide-react';

const BD_DISTRICTS = [
  'Dhaka',
  'Manikganj (Singair)',
  'Chattogram',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barishal',
  'Rangpur',
  'Mymensingh',
  'Cumilla',
  'Gazipur',
  'Narayanganj',
  'Bogura',
  'Jashore',
  "Cox's Bazar",
];

export default function CheckoutPage() {
  const { cart, cartCount, clearCart } = useCart();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    district: 'Dhaka',
    address: '',
    notes: '',
    paymentMethod: 'cod',
  });

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: prev.name || user.name || '',
        phone: prev.phone || user.phone || '',
      }));
    }
  }, [user]);

  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');
  const [orderError, setOrderError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(null);

  const deliveryFee = useMemo(() => {
    return formData.district.includes('Dhaka') || formData.district.includes('Manikganj')
      ? 60
      : 120;
  }, [formData.district]);

  const subtotal = cart?.total || 0;
  const finalTotal = Math.max(0, subtotal + deliveryFee - discountAmount);

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (!code) return;

    setCouponMsg('Checking coupon...');
    try {
      const res = await fetch(`/api/coupons?active=true&code=${encodeURIComponent(code)}`);
      const data = await res.json();
      const coupon = data?.coupons?.[0];

      if (!coupon) {
        setDiscountAmount(0);
        setCouponMsg('Invalid or expired coupon code.');
        return;
      }

      if (coupon.minOrderAmount && subtotal < coupon.minOrderAmount) {
        setDiscountAmount(0);
        setCouponMsg(`Minimum order amount ৳${coupon.minOrderAmount} required.`);
        return;
      }

      let disc =
        coupon.discountType === 'percentage'
          ? Math.round((subtotal * coupon.discountValue) / 100)
          : coupon.discountValue;

      if (coupon.maxDiscountAmount) {
        disc = Math.min(disc, coupon.maxDiscountAmount);
      }

      setDiscountAmount(disc);
      setCouponMsg(`Coupon applied! You saved ৳${disc.toLocaleString()}.`);
    } catch {
      setCouponMsg('Could not verify coupon. Please try again.');
    }
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (!cart?.items?.length) return;

    setSubmitting(true);
    setOrderError('');
    try {
      const orderPayload = {
        name: formData.name,
        phone: formData.phone,
        district: formData.district,
        address: formData.address,
        notes: formData.notes,
        paymentMethod: formData.paymentMethod,
        items: cart.items.map((i) => ({
          product: i.product?._id || i.productId,
          productName: i.product?.name || i.product?.nameBn || 'Mobile Product',
          quantity: i.quantity,
          unitPrice: i.product?.sellingPrice || i.product?.price || 0,
          totalPrice: (i.product?.sellingPrice || i.product?.price || 0) * i.quantity,
          productImage: i.product?.featuredImage || i.product?.images?.[0],
        })),
        subtotal,
        shippingCost: deliveryFee,
        discountAmount,
        totalAmount: finalTotal,
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const data = await res.json();
      if (!res.ok) {
        setOrderError(data.error || 'Failed to place order. Please try again.');
        return;
      }

      setOrderComplete({
        orderNumber: data.order?.orderNumber,
        total: finalTotal,
        paymentMethod:
          formData.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment',
      });

      clearCart();
    } catch (err) {
      setOrderError('Network error while placing order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen py-12 px-4 flex items-center justify-center bg-[#F2F4F8]">
        <div className="bg-white rounded-xl p-8 md:p-10 max-w-lg w-full text-center border border-gray-200 shadow-md">
          <div className="w-16 h-16 rounded-full bg-green-50 border border-green-500 flex items-center justify-center mx-auto mb-5 text-green-600">
            <CheckCircle size={36} />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#EF4A23]">
            Thank You! Order Confirmed
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#081621] mt-1 mb-3">
            Order Placed Successfully
          </h1>
          <p className="text-xs md:text-sm text-gray-600 leading-relaxed mb-6">
            Your order has been saved. Our team will contact you shortly to confirm delivery.
          </p>

          <div className="p-4 rounded bg-[#F2F4F8] border border-gray-200 text-left text-xs space-y-2 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-500">Order Tracking ID:</span>
              <span className="font-bold text-[#081621] font-mono">
                {orderComplete.orderNumber}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Total Payable:</span>
              <span className="font-extrabold text-[#EF4A23] text-sm">
                ৳{orderComplete.total.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Payment Method:</span>
              <span className="font-semibold text-[#081621]">
                {orderComplete.paymentMethod}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <Link
              href="/orders"
              className="flex-1 py-3 rounded text-xs font-bold text-white bg-[#EF4A23] hover:bg-[#D53E1B] transition-colors"
            >
              View Order Status
            </Link>
            <Link
              href="/"
              className="flex-1 py-3 rounded text-xs font-bold border border-gray-300 text-[#081621] bg-white hover:bg-gray-50"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 md:py-10 bg-[#F2F4F8] text-[#111111]">
      <div className="max-w-[1320px] mx-auto px-4">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
          <Link href="/cart" className="hover:text-[#EF4A23] flex items-center gap-1">
            <ArrowLeft size={12} /> Back to Cart
          </Link>
          <span>/</span>
          <span className="text-[#081621] font-semibold">Secure Checkout</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-extrabold mb-6 text-[#081621]">
          Order Confirmation &amp; Checkout
        </h1>

        {orderError && (
          <div className="mb-6 p-4 rounded bg-red-50 border border-red-300 text-red-700 text-sm font-medium">
            {orderError}
          </div>
        )}

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded p-6 border border-gray-200 shadow-sm">
              <h2 className="text-base font-bold text-[#081621] mb-4 flex items-center gap-2">
                <Truck size={18} className="text-[#EF4A23]" />
                <span>Delivery Information (Bangladesh)</span>
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#081621] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded text-xs md:text-sm border border-gray-300 bg-[#F9FAFB] focus:outline-none focus:border-[#EF4A23]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#081621] mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="017XXXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded text-xs md:text-sm border border-gray-300 bg-[#F9FAFB] focus:outline-none focus:border-[#EF4A23]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#081621] mb-1">
                    District *
                  </label>
                  <select
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded text-xs md:text-sm border border-gray-300 bg-[#F9FAFB] focus:outline-none focus:border-[#EF4A23] cursor-pointer"
                  >
                    {BD_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#081621] mb-1">
                    Full Delivery Address *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="House #, Road #, Area, Thana..."
                    className="w-full px-3.5 py-2.5 rounded text-xs md:text-sm border border-gray-300 bg-[#F9FAFB] focus:outline-none focus:border-[#EF4A23]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#081621] mb-1">
                    Order Notes (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Any special delivery instructions..."
                    className="w-full px-3.5 py-2.5 rounded text-xs md:text-sm border border-gray-300 bg-[#F9FAFB] focus:outline-none focus:border-[#EF4A23]"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded p-6 border border-gray-200 shadow-sm">
              <h2 className="text-base font-bold text-[#081621] mb-4 flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#EF4A23]" />
                <span>Payment Method</span>
              </h2>

              <label className="flex items-center gap-3 p-4 rounded border cursor-pointer bg-[#FFF8F6] border-[#EF4A23]">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={formData.paymentMethod === 'cod'}
                  onChange={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                  className="accent-[#EF4A23]"
                />
                <div className="flex-1">
                  <p className="font-bold text-xs md:text-sm text-[#081621]">
                    Cash on Delivery (COD)
                  </p>
                  <p className="text-[11px] text-gray-500">
                    Pay in cash upon receiving and checking your product
                  </p>
                </div>
                <Banknote className="w-5 h-5 text-[#EF4A23]" />
              </label>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded p-6 border border-gray-200 shadow-sm">
              <h3 className="font-bold text-sm text-[#081621] mb-4 pb-2 border-b border-gray-200">
                Order Items ({cartCount})
              </h3>

              <div className="space-y-3 max-h-60 overflow-y-auto pr-1 divide-y divide-gray-100">
                {cart?.items?.map((item) => {
                  const prod = item.product || {};
                  const price = prod.sellingPrice || prod.price || 0;
                  return (
                    <div
                      key={prod._id || item.productId}
                      className="pt-2 first:pt-0 flex items-center gap-3"
                    >
                      <div className="w-12 h-12 rounded overflow-hidden bg-[#F9FAFB] border border-gray-200 flex-shrink-0">
                        <img
                          src={
                            prod.featuredImage ||
                            prod.images?.[0] ||
                            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80'
                          }
                          alt={prod.name || ''}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-[#081621] truncate">
                          {prod.name || prod.nameBn}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          Qty: {item.quantity} × ৳{price.toLocaleString()}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#EF4A23]">
                        ৳{(price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Coupon */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter coupon code"
                    className="flex-1 px-3 py-2 rounded text-xs border border-gray-300 bg-[#F9FAFB] focus:outline-none focus:border-[#3749BB]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-3.5 py-2 rounded text-xs font-bold text-white bg-[#3749BB] hover:bg-[#081621]"
                  >
                    Apply
                  </button>
                </div>
                {couponMsg && (
                  <p className="text-[11px] mt-1.5 font-semibold text-[#3749BB]">{couponMsg}</p>
                )}
              </div>

              {/* Totals */}
              <div className="mt-4 pt-4 border-t border-gray-200 space-y-2 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-[#081621]">
                    ৳{subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee:</span>
                  <span className="font-semibold text-[#081621]">৳{deliveryFee}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-600 font-semibold">
                    <span>Coupon Discount:</span>
                    <span>-৳{discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-extrabold text-[#081621] pt-3 border-t border-gray-200">
                  <span>Total Payable:</span>
                  <span className="text-[#EF4A23]">৳{finalTotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || cartCount === 0}
                className="w-full mt-6 py-3 rounded font-bold text-xs md:text-sm text-white bg-[#EF4A23] hover:bg-[#D53E1B] shadow transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Lock size={15} />
                <span>{submitting ? 'Placing Order...' : 'Confirm Order'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
