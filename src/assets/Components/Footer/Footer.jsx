
import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-green-600 text-white mt-10">

            {/* Top Section */}
            <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Brand */}
                <div>
                    <h2 className="text-2xl font-bold mb-3">
                        Book<span className="text-yellow-300">Vibe</span>
                    </h2>
                    <p className="text-green-100 text-sm leading-relaxed">
                        আপনার পছন্দের বইগুলো একসাথে ট্র্যাক করুন। পড়ুন, উপভোগ করুন এবং নতুন বই আবিষ্কার করুন।
                    </p>
                </div>

                {/* Links */}
                <div>
                    <h3 className="text-yellow-300 font-semibold mb-3 text-sm uppercase tracking-wider">Quick Links</h3>
                    <ul className="flex flex-col gap-2">
                        <li><a href="/" className="text-green-100 hover:text-yellow-300 transition-colors text-sm">Home</a></li>
                        <li><a href="/listed" className="text-green-100 hover:text-yellow-300 transition-colors text-sm">Listed Books</a></li>
                        <li><a href="/pages" className="text-green-100 hover:text-yellow-300 transition-colors text-sm">Pages to Read</a></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-yellow-300 font-semibold mb-3 text-sm uppercase tracking-wider">Contact</h3>
                    <ul className="flex flex-col gap-2 text-sm text-green-100">
                        <li>📧 bookvibe@email.com</li>
                        <li>📞 +880 1700-000000</li>
                        <li>📍 Dhaka, Bangladesh</li>
                    </ul>
                </div>

            </div>

            {/* Bottom Bar */}
            <div className="border-t border-green-500 py-4 text-center text-green-200 text-xs">
                © 2024 <span className="text-yellow-300 font-semibold">BookVibe</span>. All rights reserved.
            </div>

        </footer>
    );
};

export default Footer;