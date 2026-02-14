'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [userInfo, setUserInfo] = useState(null);
    const pathname = usePathname();

    useEffect(() => {
        const storedUser = localStorage.getItem('userInfo');
        if (storedUser) {
            setUserInfo(JSON.parse(storedUser));
        }
    }, [pathname]);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Tournaments', path: '/tournaments' },
        { name: 'Leaderboard', path: '/leaderboard' },
        { name: 'About', path: '/about' },
    ];

    if (userInfo && userInfo.isAdmin) {
        navLinks.push({ name: 'Admin', path: '/admin' });
    }

    const isActive = (path) => pathname === path;

    return (
        <nav className="fixed w-full z-50 transition-all duration-300 bg-deep-charcoal/80 backdrop-blur-md border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link href="/" className="flex items-center gap-1.5 group">
                            <span className="text-2xl md:text-3xl font-orbitron font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-neon-red to-white group-hover:text-glow transition-all duration-300">
                                PHANTOM
                            </span>
                            <span className="text-xl md:text-2xl font-orbitron font-bold text-gray-500 group-hover:text-white transition-colors duration-300">ARENA</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.path}
                                    className={`px-3 py-2 rounded-md text-sm font-medium tracking-wide transition-all duration-300 relative group ${isActive(link.path) ? 'text-neon-red' : 'text-gray-300 hover:text-white'
                                        }`}
                                >
                                    {link.name}
                                    <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-neon-red transform origin-left transition-transform duration-300 ${isActive(link.path) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Call to Action Button */}
                    <div className="hidden md:block">
                        {userInfo ? (
                            <Link
                                href="/profile"
                                className="relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden font-bold text-white transition-all duration-300 bg-gray-800 border border-neon-red rounded hover:bg-neon-red box-glow-hover group"
                            >
                                <span className="relative font-orbitron tracking-wider">PROFILE</span>
                            </Link>
                        ) : (
                            <Link
                                href="/auth"
                                className="relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden font-bold text-white transition-all duration-300 bg-neon-red rounded hover:bg-red-700 box-glow-hover group"
                            >
                                <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
                                <span className="relative font-orbitron tracking-wider">PLAY NOW</span>
                            </Link>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={toggleMenu}
                            type="button"
                            className="bg-white/5 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none"
                        >
                            <span className="sr-only">Open main menu</span>
                            {!isMenuOpen ? (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            ) : (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black/95 backdrop-blur-xl border-b border-white/10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.path}
                            className={`block px-3 py-2 rounded-md text-base font-medium ${isActive(link.path) ? 'text-neon-red bg-white/5' : 'text-gray-300 hover:text-white hover:bg-white/5'
                                }`}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    {userInfo ? (
                        <Link
                            href="/profile"
                            className="text-white bg-gray-800 border border-neon-red hover:bg-neon-red block px-3 py-2 rounded-md text-base font-medium mt-4 text-center font-orbitron"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            PROFILE
                        </Link>
                    ) : (
                        <Link
                            href="/auth"
                            className="text-white bg-neon-red hover:bg-red-700 block px-3 py-2 rounded-md text-base font-medium mt-4 text-center font-orbitron"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            PLAY NOW
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
