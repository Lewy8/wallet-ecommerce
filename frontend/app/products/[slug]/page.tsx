import { getProduct, getImageUrl } from '@/lib/api';
import AddToCartButton from '@/components/AddToCartButton';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const dynamic = 'force-dynamic';

interface PageProps {
    params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: PageProps) {
    const { slug } = await params;

    let product;
    try {
        product = await getProduct(slug);
    } catch (e) {
        notFound();
    }

    const mainImage = product.images?.[0] ? getImageUrl(product.images[0]) : '/placeholder.png';

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Back Button */}
            <Link
                href="/products"
                className="inline-flex items-center gap-2 text-pink-600 hover:text-pink-700 mb-8 font-medium transition-colors"
            >
                <ArrowLeft className="h-5 w-5" />
                Back to Shop
            </Link>

            <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 lg:items-start">
                {/* Image Gallery */}
                <div className="flex flex-col">
                    <div className="aspect-square w-full overflow-hidden rounded-2xl bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-100 shadow-lg">
                        <img
                            src={mainImage}
                            alt={product.name}
                            className="h-full w-full object-cover object-center hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </div>

                {/* Product Info */}
                <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
                    <div className="mb-4">
                        <span className="inline-block px-4 py-2 text-sm font-medium text-pink-600 bg-pink-50 rounded-full border border-pink-200">
                            {product.category?.name}
                        </span>
                    </div>

                    <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                        {product.name}
                    </h1>

                    <div className="mt-6">
                        <h2 className="sr-only">Product information</h2>
                        <p className="text-4xl font-bold text-pink-600">${Number(product.price).toFixed(2)}</p>
                    </div>

                    <div className="mt-6 border-t border-pink-100 pt-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                        <div
                            className="text-base text-gray-700 space-y-4 leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: product.description || 'No description available.' }}
                        />
                    </div>

                    <div className="mt-6 border-t border-pink-100 pt-6">
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-medium text-gray-700">Availability:</span>
                            <span className={`px-4 py-2 rounded-full text-sm font-bold ${product.stock > 0 ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'}`}>
                                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                            </span>
                        </div>
                    </div>

                    <div className="mt-10 flex gap-4">
                        <AddToCartButton product={product} />
                        <Link
                            href="/products"
                            className="flex-1 px-8 py-4 text-center text-lg font-bold text-pink-600 bg-white border-2 border-pink-500 rounded-full hover:bg-pink-50 transition-all duration-300"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
