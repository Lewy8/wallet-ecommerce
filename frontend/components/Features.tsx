'use client';

import { Heart, Sparkles, DollarSign } from 'lucide-react';

export default function Features() {
    const features = [
        {
            icon: Heart,
            title: 'Eco-Friendly',
            description: 'Reduce waste and give pre-loved items a second chance at life.',
            color: 'from-pink-500 to-rose-500'
        },
        {
            icon: Sparkles,
            title: 'Unique Finds',
            description: 'Discover one-of-a-kind pieces you won\'t find anywhere else.',
            color: 'from-rose-500 to-pink-400'
        },
        {
            icon: DollarSign,
            title: 'Affordable Prices',
            description: 'Quality items at prices that won\'t break the bank.',
            color: 'from-pink-400 to-rose-400'
        }
    ];

    return (
        <div className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-4">
                        Why Shop Thrift?
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Shopping secondhand isn't just smart—it's sustainable, stylish, and satisfying!
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group relative bg-gradient-to-br from-pink-50 to-white p-8 rounded-2xl border border-pink-100 hover:shadow-xl hover:shadow-pink-100 transition-all duration-300 transform hover:-translate-y-2"
                        >
                            <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${feature.color} mb-4 shadow-lg shadow-pink-200`}>
                                <feature.icon className="h-8 w-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                            <p className="text-gray-600">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
