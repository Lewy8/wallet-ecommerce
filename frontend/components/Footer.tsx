import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Heart } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-gradient-to-br from-pink-50 to-rose-50 border-t border-pink-100 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* About Section */}
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-4">
                            Jackie's Thrifts
                        </h3>
                        <p className="text-gray-600 mb-4">
                            Your destination for unique, sustainable fashion. Quality pre-loved items at amazing prices. 💖
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-white rounded-full text-pink-500 hover:bg-pink-500 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-110"
                                aria-label="Facebook"
                            >
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-white rounded-full text-pink-500 hover:bg-pink-500 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-110"
                                aria-label="Instagram"
                            >
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-white rounded-full text-pink-500 hover:bg-pink-500 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-110"
                                aria-label="Twitter"
                            >
                                <Twitter className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/" className="text-gray-600 hover:text-pink-500 transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="text-gray-600 hover:text-pink-500 transition-colors">
                                    Shop
                                </Link>
                            </li>
                            <li>
                                <Link href="/checkout" className="text-gray-600 hover:text-pink-500 transition-colors">
                                    Cart
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold text-gray-900 mb-4">Contact Us</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2 text-gray-600">
                                <Phone className="h-5 w-5 text-pink-500 mt-0.5 flex-shrink-0" />
                                <span>+255763845788</span>
                            </li>
                            <li className="flex items-start gap-2 text-gray-600">
                                <Mail className="h-5 w-5 text-pink-500 mt-0.5 flex-shrink-0" />
                                <a href="mailto:hello@jackiesthrifts.com" className="hover:text-pink-500 transition-colors">
                                    jackiesthrifts@hotmail.com
                                </a>
                            </li>
                            <li className="flex items-start gap-2 text-gray-600">
                                <MapPin className="h-5 w-5 text-pink-500 mt-0.5 flex-shrink-0" />
                                <span>Dar es Salaam, Tanzania</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-pink-200 mt-8 pt-6 text-center">
                    <p className="text-gray-600 flex items-center justify-center gap-2">
                        © {new Date().getFullYear()} Jackie's Thrifts. All rights reserved.
                        <Heart className="h-4 w-4 text-pink-500 fill-pink-500" />
                    </p>
                </div>
            </div>
        </footer>
    );
}
