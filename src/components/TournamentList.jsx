'use client';

import React, { useState, useEffect } from 'react';
import TournamentCard from './TournamentCard';
import TournamentDetailModal from './TournamentDetailModal';

const TournamentList = ({ initialTournaments }) => {
    const [userInfo, setUserInfo] = useState(null);
    const [selectedResult, setSelectedResult] = useState(null);
    const [selectedTournament, setSelectedTournament] = useState(null);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('userInfo'));
        if (user) setUserInfo(user);
    }, []);

    const getImageUrl = (imagePath) => {
        if (!imagePath) return "https://images.unsplash.com/photo-1593305841991-05c29736cef7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        if (imagePath.startsWith('http')) return imagePath;
        return imagePath;
    };

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {initialTournaments.length > 0 ? (
                initialTournaments.map((tourney) => (
                    <TournamentCard
                        key={tourney._id}
                        tourney={tourney}
                        getImageUrl={getImageUrl}
                        userInfo={userInfo}
                        onShowResult={setSelectedResult}
                        onSelect={setSelectedTournament}
                    />
                ))
            ) : (
                <div className="col-span-full py-20 text-center glass-panel rounded-2xl border-dashed border-2 border-white/10">
                    <p className="text-gray-500 font-orbitron uppercase tracking-widest">No active deployments found at this time.</p>
                </div>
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
        </div>
    );
};

export default TournamentList;
