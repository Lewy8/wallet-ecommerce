'use client';

import { Product } from '@/lib/api';
import { useCart } from '@/context/CartContext';
import { ShoppingBag } from 'lucide-react';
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
            className={`max-w-xs flex-1 bg-indigo-600 border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500 sm:w-full transition-all ${product.stock <= 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
            <ShoppingBag className="mr-2 h-5 w-5" />
            {product.stock <= 0 ? 'Out of Stock' : (added ? 'Added to Cart!' : 'Add to Cart')}
        </button>
    );
}
