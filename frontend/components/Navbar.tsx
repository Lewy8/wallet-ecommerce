'use client';

import Link from 'next/link';
import { ShoppingCart, Menu, Sparkles } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';

export default function Navbar() {
    const { cartCount } = useCart();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="bg-white border-b border-pink-100 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="flex-shrink-0 flex items-center gap-2">
                            <Sparkles className="h-7 w-7 text-pink-500" />
                            <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                                Jackie's Thrifts
                            </span>
                        </Link>
                        <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
                            <Link href="/" className="text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-pink-500 text-sm font-medium transition-colors">
                                Home
                            </Link>
                            <Link href="/products" className="text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-pink-500 text-sm font-medium transition-colors">
                                Shop
                            </Link>
                        </div>
                    </div>
                    <div className="flex items-center">
                        <Link href="/checkout" className="p-2 text-gray-600 hover:text-pink-500 relative transition-colors">
                            <ShoppingCart className="h-6 w-6" />
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-pink-500 rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        <div className="ml-2 sm:hidden">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md text-gray-400 hover:text-pink-500">
                                <Menu className="h-6 w-6" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <div className="sm:hidden">
                    <div className="pt-2 pb-3 space-y-1">
                        <Link href="/" className="bg-pink-50 border-l-4 border-pink-500 text-pink-700 block pl-3 pr-4 py-2 text-base font-medium">
                            Home
                        </Link>
                        <Link href="/products" className="border-l-4 border-transparent text-gray-500 hover:bg-pink-50 hover:border-pink-300 hover:text-pink-700 block pl-3 pr-4 py-2 text-base font-medium">
                            Shop
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
