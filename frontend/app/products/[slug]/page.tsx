import { getProduct, getImageUrl } from '@/lib/api';
import AddToCartButton from '@/components/AddToCartButton'; // We'll create a client component for this
import { notFound } from 'next/navigation';

// Client component wrapper for AddToCart because page is server component
// Actually, we can just make a small client component inline or separate 
// referencing useCart. I'll make a separate one or just use a Client Component for the interactive part.
// Let's create a separate file for the button to keep this page clean Server Component.

export const dynamic = 'force-dynamic';

export default async function ProductPage({ params }: { params: { slug: string } }) {
    // await params is required in next 15/canary, but in 14 it's sync. Safe to await.
    // Actually params is not a promise in standard 14, but good practice.
    // Wait, in Next 15 params IS a promise. Assuming Next 14 here, but await doesn't hurt.
    const { slug } = params;
    let product;
    try {
        product = await getProduct(slug);
    } catch (e) {
        notFound();
    }

    const mainImage = product.images?.[0] ? getImageUrl(product.images[0]) : '/placeholder.png';

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
                {/* Image Gallery */}
                <div className="flex flex-col">
                    <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-100">
                        <img
                            src={mainImage}
                            alt={product.name}
                            className="h-full w-full object-cover object-center"
                        />
                    </div>
                    {/* Thumbnails could go here */}
                </div>

                {/* Product Info */}
                <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
                    <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{product.name}</h1>
                    <div className="mt-3">
                        <h2 className="sr-only">Product information</h2>
                        <p className="text-3xl text-gray-900 py-4 border-b border-gray-200">${Number(product.price).toFixed(2)}</p>
                    </div>

                    <div className="mt-6">
                        <h3 className="sr-only">Description</h3>
                        <div className="text-base text-gray-700 space-y-6" dangerouslySetInnerHTML={{ __html: product.description || '' }} />
                    </div>

                    <div className="mt-6">
                        <div className="flex items-center">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                            </span>
                        </div>
                    </div>

                    <div className="mt-10 flex">
                        <AddToCartButton product={product} />
                    </div>
                </div>
            </div>
        </div>
    );
}
