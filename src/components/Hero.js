'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const images = [
    '/assets/hero/free_fire_hero_1.png',
    '/assets/hero/free_fire_hero_2.png',
    '/assets/hero/free_fire_hero_3.png'
];

const Hero = () => {
    const [userInfo, setUserInfo] = useState(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const storedUser = localStorage.getItem('userInfo');
        if (storedUser) {
            setUserInfo(JSON.parse(storedUser));
        }

        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Slider */}
            <div className="absolute inset-0 z-0">
                {images.map((image, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-30' : 'opacity-0'
                            }`}
                    >
                        <img
                            src={image}
                            alt={`Hero Background ${index + 1}`}
                            className="w-full h-full object-cover"
                        />
                    </div>
                ))}

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal via-deep-charcoal/80 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-deep-charcoal via-transparent to-deep-charcoal"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6">
                    <span className="block text-white mb-2">DOMINATE THE</span>
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-neon-red to-white text-glow animate-pulse-slow">
                        ARENA
                    </span>
                </h1>

                <p className="text-lg md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto font-light tracking-wide">
                    Join the competition. Compete in high-stakes tournaments. Rise to the top of the leaderboards.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <Link
                        href={userInfo ? "/tournaments" : "/auth"}
                        className="px-8 py-4 bg-neon-red text-white text-lg font-bold rounded hover:bg-red-700 transition-all duration-300 box-glow-hover clip-path-slant"
                        style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)' }}
                    >
                        PLAY NOW
                    </Link>
                    <Link
                        href="/about"
                        className="px-8 py-4 bg-transparent border border-white/20 text-white text-lg font-bold rounded hover:bg-white/5 transition-all duration-300 backdrop-blur-sm"
                        style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)' }}
                    >
                        LEARN MORE
                    </Link>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </div>
    );
};

export default Hero;
