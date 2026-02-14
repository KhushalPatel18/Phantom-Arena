'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import TournamentDetailModal from './TournamentDetailModal';

const TournamentCarousel = () => {
    const [tournaments, setTournaments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [userInfo, setUserInfo] = useState(null);
    const [selectedTournament, setSelectedTournament] = useState(null);
    const [selectedResult, setSelectedResult] = useState(null);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('userInfo'));
        if (user) setUserInfo(user);

        const fetchTournaments = async () => {
            try {
                const response = await fetch('/api/tournaments');
                const data = await response.json();
                if (Array.isArray(data)) {
                    const upcoming = data.filter(t => t.status === 'upcoming').slice(0, 3);
                    setTournaments(upcoming);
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
        return imagePath; // Should already be something like /api/upload/...
    };

    const getStatusBadge = (tourney) => {
        if (userInfo && tourney.registeredPlayers?.some(p => p._id === userInfo._id || p === userInfo._id)) {
            return (
                <span className="absolute top-4 right-4 z-20 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full border border-green-500 shadow-lg shadow-green-900/40">
                    REGISTERED
                </span>
            );
        }
        if (userInfo && tourney.pendingPlayers?.some(p => p._id === userInfo._id || p === userInfo._id)) {
            return (
                <span className="absolute top-4 right-4 z-20 bg-yellow-600 text-white text-xs font-bold px-3 py-1 rounded-full border border-yellow-500 shadow-lg shadow-yellow-900/40 animate-pulse">
                    APPROVAL PENDING
                </span>
            );
        }
        return (
            <span className="absolute top-4 right-4 z-20 bg-neon-red text-white text-xs font-bold px-3 py-1 rounded-full">
                {tourney.status === 'upcoming' ? 'REGISTRATION OPEN' : tourney.status.toUpperCase()}
            </span>
        );
    };

    return (
        <section className="py-20 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                    <div className="flex-1 mr-4">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-2 leading-tight">
                            ACTIVE <span className="text-neon-red">TOURNAMENTS</span>
                        </h2>
                        <div className="h-1 w-16 md:w-20 bg-neon-red"></div>
                    </div>
                    <Link href="/tournaments" className="hidden md:flex items-center text-neon-red hover:text-white transition-colors font-bold">
                        VIEW ALL <span className="ml-2">→</span>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {loading ? (
                        <div className="text-white col-span-3 text-center py-20">
                            <div className="inline-block w-8 h-8 border-4 border-neon-red border-t-transparent rounded-full animate-spin mb-4"></div>
                            <p>Loading Active Tournaments...</p>
                        </div>
                    ) : tournaments.length > 0 ? (
                        tournaments.map((tourney) => (
                            <div
                                key={tourney._id}
                                onClick={() => setSelectedTournament(tourney)}
                                className="group glass-panel rounded-xl overflow-hidden hover:border-neon-red/50 transition-all duration-300 relative cursor-pointer"
                            >
                                <div className="h-48 overflow-hidden relative">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                                    <Image
                                        src={getImageUrl(tourney.image)}
                                        alt={tourney.title}
                                        fill
                                        className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                                    />
                                    {getStatusBadge(tourney)}
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-red transition-colors">{tourney.title}</h3>
                                    <div className="flex justify-between items-center text-sm text-gray-400 mb-4">
                                        <span>G: {tourney.game}</span>
                                        <span>D: {new Date(tourney.date).toLocaleDateString('en-GB')}</span>
                                    </div>
                                    <div className="flex justify-between items-center border-t border-white/10 pt-4">
                                        <div>
                                            <p className="text-xs text-gray-500">PRIZE POOL</p>
                                            <p className="text-lg font-bold text-neon-red">{tourney.prizePool || tourney.prize}</p>
                                        </div>
                                        {userInfo && tourney.registeredPlayers?.some(p => p._id === userInfo._id || p === userInfo._id) ? (
                                            <button disabled className="px-4 py-2 bg-green-600/20 text-green-500 border border-green-600/40 font-bold rounded text-xs transition-colors">
                                                REGISTERED
                                            </button>
                                        ) : userInfo && tourney.pendingPlayers?.some(p => p._id === userInfo._id || p === userInfo._id) ? (
                                            <button disabled className="px-4 py-2 bg-yellow-600/20 text-yellow-500 border border-yellow-600/40 font-bold rounded text-xs transition-colors animate-pulse">
                                                PENDING
                                            </button>
                                        ) : (
                                            <Link
                                                href={`/register/${tourney._id}`}
                                                onClick={(e) => e.stopPropagation()}
                                                className="px-4 py-2 bg-white/10 hover:bg-neon-red text-white text-sm font-bold rounded transition-colors"
                                            >
                                                JOIN NOW
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-white col-span-3 text-center py-20">
                            <p className="text-gray-400">No active tournaments found.</p>
                        </div>
                    )}
                </div>

                <div className="md:hidden mt-8 text-center">
                    <Link href="/tournaments" className="inline-block px-6 py-3 border border-neon-red text-neon-red font-bold rounded hover:bg-neon-red hover:text-white transition-colors">
                        VIEW ALL TOURNAMENTS
                    </Link>
                </div>
            </div>

            {/* Tournament Detail Modal */}
            {selectedTournament && (
                <TournamentDetailModal
                    tourney={selectedTournament}
                    onClose={() => setSelectedTournament(null)}
                    getImageUrl={getImageUrl}
                    userInfo={userInfo}
                    onShowResult={setSelectedResult}
                />
            )}
            {/* Result Modal */}
            {selectedResult && (
                <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/95 backdrop-blur-lg transition-all animate-in fade-in" onClick={() => setSelectedResult(null)}>
                    <div className="relative max-w-5xl w-full max-h-[85vh] overflow-hidden rounded-2xl border border-white/10 shadow-2xl mt-16 md:mt-0" onClick={e => e.stopPropagation()}>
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
        </section>
    );
};

export default TournamentCarousel;
