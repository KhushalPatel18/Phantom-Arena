'use client';

import React from 'react';

const About = () => {
    return (
        <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-black">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-700">
                    <h1 className="text-4xl md:text-7xl font-black text-white mb-6 font-orbitron tracking-tighter uppercase">
                        PHANTOM <span className="text-neon-red drop-shadow-[0_0_15px_rgba(255,0,60,0.5)]">VISION</span>
                    </h1>
                    <p className="text-gray-500 font-bold uppercase tracking-[0.3em] text-[10px]">The Evolution of Esports</p>
                    <div className="h-1 w-24 bg-neon-red mx-auto mt-6"></div>
                </div>

                <div className="glass-panel p-10 md:p-16 rounded-3xl border border-white/10 space-y-12 bg-black/40 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-neon-red/5 rounded-full -mr-32 -mt-32 blur-3xl transition-opacity group-hover:opacity-100 opacity-50"></div>

                    <div className="relative z-10 animate-in fade-in slide-in-from-left-4 delay-200">
                        <h2 className="text-3xl font-black text-white mb-6 font-orbitron uppercase tracking-widest italic flex items-center gap-4">
                            <span className="w-2 h-8 bg-neon-red rounded-full"></span>
                            THE ORIGIN
                        </h2>
                        <p className="text-gray-400 leading-relaxed text-lg font-light">
                            Phantom Arena is not just another tournament platform. We are a revolution in the esports ecosystem, designed by gamers for gamers. Born from the passion for competitive gaming, we aim to provide a professional, seamless, and high-stakes environment for players of all levels to showcase their skills.
                        </p>
                    </div>

                    <div className="relative z-10 animate-in fade-in slide-in-from-right-4 delay-400">
                        <h2 className="text-3xl font-black text-white mb-6 font-orbitron uppercase tracking-widest italic flex items-center gap-4">
                            <span className="w-2 h-8 bg-neon-red rounded-full"></span>
                            CORE PHANTOM GOAL
                        </h2>
                        <p className="text-gray-400 leading-relaxed text-lg font-light">
                            To democratize esports by creating a transparent, secure, and rewarding platform where talent meets opportunity. Whether you're an underdog squad aiming for glory or a pro team dominating the charts, Phantom Arena is your battleground.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 relative z-10">
                        <div className="bg-black/60 p-8 rounded-2xl border border-white/5 hover:border-neon-red/30 transition-all group/card shadow-xl group hover:-translate-y-2 duration-300">
                            <h3 className="text-xl font-black text-white mb-4 font-orbitron uppercase tracking-widest group-hover/card:text-neon-red transition-colors">Precision</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">Standardized rules, verified matches, and professional-grade dispute resolution for ultimate competitive integrity.</p>
                        </div>
                        <div className="bg-black/60 p-8 rounded-2xl border border-white/5 hover:border-neon-red/30 transition-all group/card shadow-xl group hover:-translate-y-2 duration-300">
                            <h3 className="text-xl font-black text-white mb-4 font-orbitron uppercase tracking-widest group-hover/card:text-neon-red transition-colors">Innovation</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">State-of-the-art anti-cheat integration and real-time combat analytics for the modern digital athlete.</p>
                        </div>
                    </div>

                    <div className="text-center pt-20 relative z-10 border-t border-white/5">
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-700 mb-8">Ready to play?</p>
                        <button
                            onClick={() => window.location.href = '/tournaments'}
                            className="bg-neon-red hover:bg-red-700 text-white font-black px-12 py-5 rounded-full uppercase tracking-[0.2em] text-xs transition-all shadow-[0_0_30px_rgba(255,0,60,0.3)] hover:scale-105"
                        >
                            Enter the Arena
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
