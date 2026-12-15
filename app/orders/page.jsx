'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Package, Loader2, ShoppingBag } from 'lucide-react';

export default function OrdersPage() {
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders', { cache: 'no-store' });
      const data = await res.json();
      if (data.orders) {
        setOrders(data.orders);
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'delivered':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">Delivered</span>;
      case 'shipped':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700">Shipped</span>;
      case 'confirmed':
      case 'processing':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700">Confirmed</span>;
      case 'cancelled':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-600">Cancelled</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700">Pending</span>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F2F4F8]">
        <Loader2 className="w-8 h-8 animate-spin text-[#EF4A23]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 md:py-10 bg-[#F2F4F8] text-[#111111]">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
          <Link href="/" className="hover:text-[#EF4A23]">Home</Link>
          <span>/</span>
          <span className="text-[#081621] font-semibold">My Orders</span>
        </div>

        <div className="rounded p-6 mb-6 bg-[#081621] text-white shadow-sm flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">
              My Order History
            </h1>
            <p className="text-xs text-gray-300 mt-1">
              Track your order status and delivery details
            </p>
          </div>
          <div className="w-12 h-12 rounded bg-white/10 flex items-center justify-center">
            <Package className="w-6 h-6 text-[#EF4A23]" />
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded p-10 md:p-14 text-center border border-gray-200 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-[#F2F4F8] flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8 text-gray-400" />
            </div>
            <h2 className="text-lg font-bold text-[#081621] mb-2">No orders placed yet</h2>
            <p className="text-xs text-gray-500 mb-6">
              Browse our latest Samsung, Honor, and mobile accessories to place your first order.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-2.5 text-white text-xs md:text-sm font-bold rounded bg-[#EF4A23] hover:bg-[#D53E1B] transition-colors"
            >
              <span>Shop Now</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order._id || order.orderNumber}
                className="bg-white rounded p-5 md:p-6 border border-gray-200 shadow-sm space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-200">
                  <div>
                    <span className="text-[11px] text-gray-500">Order ID:</span>
                    <p className="font-mono font-bold text-xs md:text-sm text-[#081621]">
                      {order.orderNumber}
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] text-gray-500">Date:</span>
                    <p className="text-xs text-[#081621]">
                      {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'Today'}
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] text-gray-500">Total Amount:</span>
                    <p className="font-bold text-sm text-[#EF4A23]">
                      ৳{order.total?.toLocaleString() || 0}
                    </p>
                  </div>
                  <div>{getStatusBadge(order.status)}</div>
                </div>

                <div className="space-y-2">
                  {(order.items || []).map((it, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs py-1">
                      <span className="font-semibold text-[#081621] truncate max-w-xs">
                        {it.name}
                      </span>
                      <span className="text-gray-600">
                        {it.quantity} × ৳{it.price?.toLocaleString() || 0}
                      </span>
                    </div>
                  ))}
                </div>

                {order.shippingAddress && (
                  <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-500">
                    <span>Delivery Address: </span>
                    <span className="text-[#081621]">
                      {order.shippingAddress.name}, {order.shippingAddress.address},{' '}
                      {order.shippingAddress.city} ({order.shippingAddress.phone})
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
