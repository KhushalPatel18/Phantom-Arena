'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const Tournaments = () => {
    const [tournaments, setTournaments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedResult, setSelectedResult] = useState(null);
    const [userInfo, setUserInfo] = useState(null);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('userInfo'));
        if (user) setUserInfo(user);

        const fetchTournaments = async () => {
            try {
                const response = await fetch('/api/tournaments');
                const data = await response.json();

                if (Array.isArray(data)) {
                    const freeFireTournaments = data.filter(t => t.game === 'Free Fire');
                    setTournaments(freeFireTournaments);
                } else {
                    console.error("API returned non-array data:", data);
                    setTournaments([]);
                }
            } catch (error) {
                console.error("Error fetching tournaments:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTournaments();
    }, []);

    const getImageUrl = (imagePath) => {
        if (!imagePath) return "https://images.unsplash.com/photo-1593305841991-05c29736cef7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        if (imagePath.startsWith('http')) return imagePath;
        return imagePath;
    };

    return (
        <div className="min-h-screen pt-20 pb-20 px-4 sm:px-6 lg:px-8 bg-deep-charcoal">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-4 font-orbitron">
                        <span className="text-neon-red">FREE FIRE</span> TOURNAMENTS
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light tracking-wide">
                        Prove your skills. Compete against the best. Win big prizes. Only the strongest survive.
                    </p>
                    <div className="h-1 w-24 bg-neon-red mx-auto mt-6"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {loading ? (
                        [1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="glass-panel rounded-xl overflow-hidden h-[450px] flex flex-col animate-pulse">
                                <div className="h-56 bg-white/5"></div>
                                <div className="p-6 space-y-4">
                                    <div className="h-8 bg-white/10 w-3/4 rounded-lg"></div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="h-10 bg-white/5 rounded"></div>
                                        <div className="h-10 bg-white/5 rounded"></div>
                                        <div className="h-10 bg-white/5 rounded"></div>
                                        <div className="h-10 bg-white/5 rounded"></div>
                                    </div>
                                    <div className="mt-auto pt-4 flex justify-between items-center">
                                        <div className="h-10 bg-white/5 w-24 rounded"></div>
                                        <div className="h-10 bg-white/10 w-28 rounded"></div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : tournaments.length > 0 ? (
                        tournaments.map((tourney) => (
                            <div key={tourney._id} className="group glass-panel rounded-xl overflow-hidden hover:border-neon-red/50 transition-all duration-300 flex flex-col hover:shadow-[0_0_20px_rgba(255,0,60,0.15)] bg-black/20">
                                {/* Image & Status */}
                                <div className="h-56 overflow-hidden relative">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent z-10"></div>
                                    <img
                                        src={getImageUrl(tourney.image)}
                                        alt={tourney.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                        loading="lazy"
                                    />
                                    <span className={`absolute top-4 right-4 z-20 text-[10px] font-black tracking-tighter px-3 py-1.5 rounded border ${!tourney.isRegistrationOpen || tourney.registeredPlayers?.length >= (tourney.maxSlots || 100) ? 'bg-gray-800 text-gray-400 border-white/5' : 'bg-neon-red text-white border-white/10 shadow-lg shadow-red-900/40'}`}>
                                        {tourney.status === 'completed' ? 'MATCH COMPLETED' : (!tourney.isRegistrationOpen ? 'ACCESS CLOSED' : (tourney.registeredPlayers?.length >= (tourney.maxSlots || 100) ? 'CAPACITY FULL' : 'REGISTRATION OPEN'))}
                                    </span>
                                    <span className="absolute bottom-4 left-4 z-20 bg-black/70 backdrop-blur-md border border-white/10 text-white text-[10px] font-bold px-3 py-1.5 rounded flex items-center gap-2 uppercase tracking-widest">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> {tourney.game}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex-grow flex flex-col">
                                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-neon-red transition-colors font-orbitron tracking-tight">{tourney.title}</h3>

                                    <div className="grid grid-cols-2 gap-4 mb-8">
                                        <div className="bg-white/5 p-3 rounded-lg border border-white/5 group-hover:bg-white/10 transition-colors">
                                            <p className="text-gray-500 text-[9px] uppercase font-black tracking-widest mb-1">Match Mode</p>
                                            <p className="text-white text-sm font-bold">{tourney.mode}</p>
                                        </div>
                                        <div className="bg-white/5 p-3 rounded-lg border border-white/5 group-hover:bg-white/10 transition-colors">
                                            <p className="text-gray-500 text-[9px] uppercase font-black tracking-widest mb-1">Tournament Date</p>
                                            <p className="text-white text-[11px] font-bold">{new Date(tourney.date).toLocaleDateString('en-GB')} | {tourney.time}</p>
                                        </div>
                                        <div className="bg-white/5 p-3 rounded-lg border border-white/5 group-hover:bg-white/10 transition-colors">
                                            <p className="text-gray-500 text-[9px] uppercase font-black tracking-widest mb-1">Entry Fee</p>
                                            <p className="text-yellow-500 text-sm font-black italic">{tourney.entryFee || 'Free'}</p>
                                        </div>
                                        <div className="bg-white/5 p-3 rounded-lg border border-white/5 group-hover:bg-white/10 transition-colors">
                                            <p className="text-gray-500 text-[9px] uppercase font-black tracking-widest mb-1">Team Slots</p>
                                            <p className="text-white text-sm font-bold">{tourney.registeredPlayers?.length || 0} / {tourney.maxSlots || 100}</p>
                                        </div>
                                    </div>

                                    <div className="mt-auto border-t border-white/10 pt-5 flex items-center justify-between">
                                        <div>
                                            <p className="text-[9px] text-gray-500 uppercase tracking-[0.2em] mb-1 font-black">Prize Pool</p>
                                            <p className="text-2xl font-black text-neon-red text-glow">{tourney.prizePool || tourney.prize}</p>
                                        </div>
                                        {tourney.resultImage ? (
                                            <button
                                                onClick={() => setSelectedResult(getImageUrl(tourney.resultImage))}
                                                className="px-6 py-2.5 bg-yellow-600/10 hover:bg-yellow-600 text-yellow-500 hover:text-white border border-yellow-600/30 font-bold rounded uppercase tracking-widest text-[10px] transition-all duration-300"
                                            >
                                                RESULTS
                                            </button>
                                        ) : userInfo && tourney.pendingPlayers?.some(p => p._id === userInfo._id || p === userInfo._id) ? (
                                            <button disabled className="px-6 py-2.5 bg-yellow-600/20 text-yellow-500 border border-yellow-600/40 font-bold rounded text-[10px] uppercase tracking-widest animate-pulse">
                                                APPROVAL PENDING
                                            </button>
                                        ) : userInfo && tourney.registeredPlayers?.some(p => p._id === userInfo._id || p === userInfo._id) ? (
                                            <button disabled className="px-6 py-2.5 bg-green-600/20 text-green-500 border border-green-600/40 font-bold rounded text-[10px] uppercase tracking-widest">
                                                REGISTERED
                                            </button>
                                        ) : (tourney.isRegistrationOpen && tourney.registeredPlayers?.length < (tourney.maxSlots || 100)) ? (
                                            <Link
                                                href={`/register/${tourney._id}`}
                                                className="px-8 py-2.5 bg-white/5 hover:bg-neon-red text-white hover:shadow-lg hover:shadow-red-900/30 border border-white/10 hover:border-transparent font-black rounded uppercase tracking-widest text-[10px] transition-all duration-300"
                                            >
                                                REGISTER
                                            </Link>
                                        ) : (
                                            <button disabled className="px-6 py-2.5 bg-white/5 text-gray-600 border border-white/5 font-bold rounded text-[10px] uppercase tracking-widest">
                                                {tourney.registeredPlayers?.length >= (tourney.maxSlots || 100) ? 'FULL HOUSE' : 'LOCKED'}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-20 text-center glass-panel rounded-2xl border-dashed border-2 border-white/10">
                            <p className="text-gray-500 font-orbitron uppercase tracking-widest">No active deployments found at this time.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Result Modal */}
            {selectedResult && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-lg transition-all animate-in fade-in" onClick={() => setSelectedResult(null)}>
                    <div className="relative max-w-5xl w-full max-h-[90vh] overflow-hidden rounded-2xl border border-white/10 shadow-2xl" onClick={e => e.stopPropagation()}>
                        <button
                            className="absolute top-4 right-4 text-white bg-black/50 hover:bg-neon-red rounded-full p-2 transition-all z-20 group"
                            onClick={() => setSelectedResult(null)}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:scale-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <div className="bg-black/40 overflow-auto max-h-[90vh]">
                            <img src={selectedResult} alt="Tournament Result" className="w-full h-auto object-contain mx-auto" />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Tournaments;
