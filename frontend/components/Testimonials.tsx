'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';

export default function Testimonials() {
    const testimonials = [
        {
            name: 'Sarah M.',
            rating: 5,
            text: 'I found the most amazing vintage jacket here! The quality is incredible and the price was unbeatable. Jackie\'s Thrifts is now my go-to!',
            avatar: '👩🏻'
        },
        {
            name: 'Michael R.',
            rating: 5,
            text: 'Love the curated selection! Every piece feels special and unique. Plus, I feel good knowing I\'m shopping sustainably.',
            avatar: '👨🏽'
        },
        {
            name: 'Emma L.',
            rating: 5,
            text: 'The best thrift shop experience! Jackie has an eye for quality pieces. I always find something I love here. 💖',
            avatar: '👩🏼'
        }
    ];

    return (
        <div className="py-16 bg-gradient-to-br from-pink-50 to-rose-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-4">
                        What Our Customers Say
                    </h2>
                    <p className="text-gray-600">
                        Join thousands of happy thrifters! 💕
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:shadow-pink-200 transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <div className="flex items-center mb-4">
                                <div className="text-4xl mr-3">{testimonial.avatar}</div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                                    <div className="flex gap-1">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="h-4 w-4 fill-pink-500 text-pink-500" />
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <p className="text-gray-600 italic">"{testimonial.text}"</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
