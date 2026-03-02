import React, { useState } from 'react';
import { Link } from 'react-router';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div>
            {/* Main Navbar */}
            <nav className="bg-green-600 px-6 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">

                    {/* Logo - Left */}
                    <a href="/" className="text-white text-2xl font-bold tracking-wide">
                        Book<span className="text-yellow-300">Vibe</span>
                    </a>

                    {/* Center Links - Desktop */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link to='/'>
                            <button className="text-white hover:text-yellow-300 transition-colors duration-200 border-2 border-yellow-300 py-1.5 px-2 rounded-md">
                                Home
                            </button>
                        </Link>

                        <Link to='/about'>
                            <button className="text-white hover:text-yellow-300 transition-colors duration-200 border-2 border-yellow-300 py-1.5 px-2 rounded-md">
                                About
                            </button>
                        </Link>
                        <Link to='readlist'>
                            <button className="text-white hover:text-yellow-300 transition-colors duration-200 border-2 border-yellow-300 py-1.5 px-2 rounded-md">
                                ReadList
                            </button>
                        </Link>


                    </div>

                    {/* Right Buttons - Desktop */}
                    <div className="hidden md:flex items-center gap-3">
                        <a
                            href="/signin"
                            className="text-white border border-white px-4 py-1.5 rounded hover:bg-white hover:text-green-600 transition-all duration-200 text-sm font-medium"
                        >
                            Sign In
                        </a>
                        <a
                            href="/signup"
                            className="bg-yellow-300 text-green-800 px-4 py-1.5 rounded font-semibold text-sm hover:bg-yellow-400 transition-all duration-200"
                        >
                            Sign Up
                        </a>
                    </div>

                    {/* Hamburger - Mobile */}
                    <button
                        className="md:hidden text-white focus:outline-none"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <div className="w-6 h-0.5 bg-white mb-1"></div>
                        <div className="w-6 h-0.5 bg-white mb-1"></div>
                        <div className="w-6 h-0.5 bg-white"></div>
                    </button>

                </div>
            </nav>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-green-700 px-6 py-4 flex flex-col gap-4">
                    <Link to='/'>
                        <button href="/" className="text-yellow-300 font-semibold">Home</button>
                    </Link>
                    <Link to='/about'>
                        <button href="/listed" className="text-white hover:text-yellow-300">About</button>
                    </Link>

                    <div className="flex gap-3 mt-2">
                        <a href="/signin" className="text-white border border-white px-4 py-1.5 rounded text-sm text-center flex-1 hover:bg-white hover:text-green-600 transition-all">
                            Sign In
                        </a>
                        <a href="/signup" className="bg-yellow-300 text-green-800 px-4 py-1.5 rounded text-sm font-semibold text-center flex-1 hover:bg-yellow-400 transition-all">
                            Sign Up
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Navbar;