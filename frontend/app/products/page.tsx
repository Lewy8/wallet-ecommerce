import { getProducts, getCategories } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import clsx from 'clsx';

export const dynamic = 'force-dynamic';

export default async function ProductsPage({
    searchParams,
}: {
    searchParams: { category?: string };
}) {
    const categorySlug = searchParams.category;
    const [productsData, categories] = await Promise.all([
        getProducts({ category_slug: categorySlug }),
        getCategories(),
    ]);

    const products = productsData.data || [];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-8">
                Shop Thrifted Treasures
            </h1>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-8">
                <Link
                    href="/products"
                    className={clsx(
                        "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                        !categorySlug
                            ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-200"
                            : "bg-white text-gray-700 hover:bg-pink-50 border border-pink-200"
                    )}
                >
                    All
                </Link>
                {categories.map((cat: any) => (
                    <Link
                        key={cat.id}
                        href={`/products?category=${cat.slug}`}
                        className={clsx(
                            "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                            categorySlug === cat.slug
                                ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-200"
                                : "bg-white text-gray-700 hover:bg-pink-50 border border-pink-200"
                        )}
                    >
                        {cat.name}
                    </Link>
                ))}
            </div>

            {/* Product Grid */}
            {products.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product: any) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">No treasures found in this category yet. Check back soon! 💖</p>
                </div>
            )}
        </div>
    );
}
