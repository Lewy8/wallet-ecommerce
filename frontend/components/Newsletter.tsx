'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';

export default function Newsletter() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send to your backend
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setEmail('');
        }, 3000);
    };

    return (
        <div className="py-16 bg-gradient-to-r from-pink-500 to-rose-500">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Stay in the Loop! 💌
                </h2>
                <p className="text-pink-100 mb-8 text-lg">
                    Get notified about new arrivals, special deals, and exclusive thrift finds!
                </p>
                <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                    <div className="flex gap-2">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                            className="flex-1 px-6 py-4 rounded-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-white/30 transition-all"
                        />
                        <button
                            type="submit"
                            className="px-8 py-4 bg-white text-pink-600 rounded-full font-bold hover:bg-pink-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
                        >
                            <Send className="h-5 w-5" />
                            Subscribe
                        </button>
                    </div>
                    {submitted && (
                        <p className="mt-4 text-white font-medium animate-pulse">
                            ✨ Thanks for subscribing! Check your inbox soon!
                        </p>
                    )}
                </form>
            </div>
        </div>
    );
}
