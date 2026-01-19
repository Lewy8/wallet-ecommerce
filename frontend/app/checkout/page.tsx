'use client';

import { useCart } from '@/context/CartContext';
import { createOrder, getImageUrl } from '@/lib/api';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import OrderSuccessModal from '@/components/OrderSuccessModal';
import { Loader2 } from 'lucide-react';

export default function CheckoutPage() {
    const { items, cartTotal, removeFromCart, clearCart } = useCart();
    const [formData, setFormData] = useState({
        customer_name: '',
        customer_email: '',
        customer_phone: '',
        notes: '',
    });
    const [loading, setLoading] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await createOrder({
                ...formData,
                items: items.map(item => ({
                    product_id: item.product.id,
                    quantity: item.quantity,
                    price: item.product.price
                })),
                total_price: cartTotal
            });
            clearCart();
            setShowSuccessModal(true);
        } catch (error) {
            console.error(error);
            alert('Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleModalClose = () => {
        setShowSuccessModal(false);
        router.push('/');
    };

    if (items.length === 0 && !showSuccessModal) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
                <p className="text-gray-500 mb-8">Looks like you haven't added any wallets yet.</p>
                <Link href="/products" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
                <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
                    <div className="lg:col-span-7">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="bg-white p-6 rounded-lg shadow space-y-6">
                                <h2 className="text-lg font-medium text-gray-900">Contact Information</h2>
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        required
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 border"
                                        value={formData.customer_name}
                                        onChange={e => setFormData({ ...formData, customer_name: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email (Optional)</label>
                                        <input
                                            type="email"
                                            id="email"
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 border"
                                            value={formData.customer_email}
                                            onChange={e => setFormData({ ...formData, customer_email: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 border"
                                            value={formData.customer_phone}
                                            onChange={e => setFormData({ ...formData, customer_phone: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="notes" className="block text-sm font-medium text-gray-700">Order Notes (Optional)</label>
                                    <textarea
                                        id="notes"
                                        rows={3}
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 border"
                                        value={formData.notes}
                                        onChange={e => setFormData({ ...formData, notes: e.target.value })}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-pink-500 to-rose-500 rounded-full hover:from-pink-600 hover:to-rose-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 ${loading ? 'opacity-75 cursor-wait' : 'transform hover:scale-105'}`}
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                        Processing Order...
                                    </>
                                ) : (
                                    'Place Order ✨'
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Cart Summary */}
                    <div className="mt-10 lg:mt-0 lg:col-span-5">
                        <div className="bg-gray-50 p-6 rounded-lg shadow">
                            <h2 className="text-lg font-medium text-gray-900 mb-6">Order Summary</h2>
                            <ul className="divide-y divide-gray-200">
                                {items.map((item) => (
                                    <li key={item.product.id} className="py-4 flex">
                                        <div className="flex-shrink-0 h-16 w-16 border border-gray-200 rounded-md overflow-hidden">
                                            <img
                                                src={getImageUrl(item.product.images?.[0] || null)}
                                                alt={item.product.name}
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                        <div className="ml-4 flex-1 flex flex-col">
                                            <div>
                                                <div className="flex justify-between text-base font-medium text-gray-900">
                                                    <h3>{item.product.name}</h3>
                                                    <p className="ml-4">${Number(item.product.price).toFixed(2)}</p>
                                                </div>
                                                <p className="mt-1 text-sm text-gray-500">Qty {item.quantity}</p>
                                            </div>
                                            <div className="flex-1 flex items-end justify-between text-sm">
                                                <button type="button" onClick={() => removeFromCart(item.product.id)} className="font-medium text-indigo-600 hover:text-indigo-500">Remove</button>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            <div className="border-t border-gray-200 pt-4 mt-4">
                                <div className="flex justify-between text-base font-medium text-gray-900">
                                    <p>Subtotal</p>
                                    <p>${cartTotal.toFixed(2)}</p>
                                </div>
                                <p className="mt-0.5 text-sm text-gray-500">Shipping calculated at next step.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <OrderSuccessModal
                isOpen={showSuccessModal}
                onClose={handleModalClose}
            />
        </>
    );
}
