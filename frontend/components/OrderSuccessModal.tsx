'use client';

import { X, CheckCircle, Sparkles } from 'lucide-react';
import { useEffect } from 'react';
import Link from 'next/link';

interface OrderSuccessModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function OrderSuccessModal({ isOpen, onClose }: OrderSuccessModalProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-screen items-center justify-center p-4">
                {/* Backdrop */}
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
                    onClick={onClose}
                ></div>

                {/* Modal */}
                <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 transform transition-all">
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <X className="h-6 w-6" />
                    </button>

                    {/* Success Icon */}
                    <div className="flex justify-center mb-6">
                        <div className="relative">
                            <div className="absolute inset-0 bg-pink-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
                            <CheckCircle className="relative h-20 w-20 text-pink-500" />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="text-center">
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-3">
                            Order Placed! ✨
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Thank you for shopping at Jackie's Thrifts! Your order has been received and will be processed soon.
                        </p>

                        <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-6 mb-6 border border-pink-100">
                            <div className="flex items-center justify-center gap-2 mb-2">
                                <Sparkles className="h-5 w-5 text-pink-500" />
                                <p className="text-sm font-medium text-gray-700">We'll contact you shortly</p>
                            </div>
                            <p className="text-gray-600">to confirm your order and arrange delivery 💖</p>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col gap-3">
                            <Link
                                href="/products"
                                onClick={onClose}
                                className="w-full px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold rounded-full hover:from-pink-600 hover:to-rose-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                            >
                                Continue Shopping
                            </Link>
                            <button
                                onClick={onClose}
                                className="w-full px-6 py-3 text-pink-600 font-medium hover:bg-pink-50 rounded-full transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
