'use client';

import { Product } from '@/lib/api';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, Check } from 'lucide-react';
import { useState } from 'react';

export default function AddToCartButton({ product }: { product: Product }) {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    const handleAdd = () => {
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <button
            onClick={handleAdd}
            disabled={product.stock <= 0}
            className={`flex-1 px-8 py-4 flex items-center justify-center text-lg font-bold text-white bg-gradient-to-r from-pink-500 to-rose-500 rounded-full hover:from-pink-600 hover:to-rose-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-pink-200 transform hover:scale-105 ${product.stock <= 0 ? 'opacity-50 cursor-not-allowed hover:scale-100' : ''}`}
        >
            {added ? (
                <>
                    <Check className="mr-2 h-5 w-5" />
                    Added to Cart! ✨
                </>
            ) : (
                <>
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    {product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
                </>
            )}
        </button>
    );
}
