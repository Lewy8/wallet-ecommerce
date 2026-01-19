'use client';

import { Product, getImageUrl } from '@/lib/api';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { ShoppingBag } from 'lucide-react';

export default function ProductCard({ product }: { product: Product }) {
    const { addToCart } = useCart();

    const mainImage = product.images?.[0] ? getImageUrl(product.images[0]) : '/placeholder.png';

    return (
        <div className="group relative bg-white border border-pink-100 rounded-xl overflow-hidden hover:shadow-xl hover:shadow-pink-100 transition-all duration-300">
            <div className="aspect-square bg-gradient-to-br from-pink-50 to-rose-50 relative overflow-hidden">
                <img
                    src={mainImage}
                    alt={product.name}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                />
            </div>
            <div className="p-4">
                <div className="mb-2">
                    <span className="inline-block px-3 py-1 text-xs font-medium text-pink-600 bg-pink-50 rounded-full mb-2">
                        {product.category?.name}
                    </span>
                    <Link href={`/products/${product.slug}`}>
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-pink-600 transition-colors line-clamp-1">
                            {product.name}
                        </h3>
                    </Link>
                </div>
                <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-bold text-pink-600">${Number(product.price).toFixed(2)}</span>
                    <button
                        onClick={() => addToCart(product)}
                        className="p-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full hover:from-pink-600 hover:to-rose-600 transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-pink-200 transform hover:scale-110"
                        aria-label="Add to cart"
                    >
                        <ShoppingBag size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
