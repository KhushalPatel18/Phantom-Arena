'use client';

import React, { useState, useEffect } from 'react';

const Leaderboard = () => {
    const [topTeams, setTopTeams] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const response = await fetch('/api/leaderboard');
                const data = await response.json();
                setTopTeams(data);
            } catch (error) {
                console.error("Error fetching leaderboard:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchLeaderboard();
    }, []);

    return (
        <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-deep-charcoal">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-4 font-orbitron uppercase tracking-tighter">
                        PHANTOM <span className="text-neon-red">LEADERBOARD</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto font-light tracking-wide italic">
                        The hall of fame. See who rules the Phantom Arena. Only the best remain.
                    </p>
                    <div className="h-1 w-24 bg-neon-red mx-auto mt-6"></div>
                </div>

                <div className="max-w-4xl mx-auto">
                    {/* Top Teams */}
                    <div className="glass-panel rounded-2xl p-8 border border-white/10 shadow-[0_0_50px_rgba(255,0,60,0.05)] bg-black/20">
                        <h2 className="text-2xl font-bold text-white mb-8 flex items-center font-orbitron">
                            <span className="text-neon-red mr-4 text-3xl">🏆</span> TOP TEAMS
                        </h2>
                        <div className="overflow-x-auto custom-scrollbar">
                            <table className="w-full text-left min-w-[600px]">
                                <thead>
                                    <tr className="border-b border-white/10 text-gray-500 text-[10px] uppercase font-black tracking-[0.2em]">
                                        <th className="pb-6 pl-4 w-20">Rank</th>
                                        <th className="pb-6">Team Name</th>
                                        <th className="pb-6 text-center w-24">Kills</th>
                                        <th className="pb-6 text-right pr-4 w-32">Total Points</th>
                                    </tr>
                                </thead>
                                <tbody className="text-gray-300">
                                    {loading ? (
                                        [1, 2, 3, 4, 5, 6, 7].map(i => (
                                            <tr key={i} className="border-b border-white/5 animate-pulse">
                                                <td className="py-5 pl-4"><div className="h-4 w-8 bg-white/5 rounded"></div></td>
                                                <td className="py-5"><div className="h-4 w-40 bg-white/5 rounded"></div></td>
                                                <td className="py-5 text-center"><div className="h-4 w-12 mx-auto bg-white/5 rounded"></div></td>
                                                <td className="py-5 text-right pr-4"><div className="h-4 w-16 ml-auto bg-white/5 rounded"></div></td>
                                            </tr>
                                        ))
                                    ) : topTeams.length === 0 ? (
                                        <tr>
                                            <td colSpan="4" className="py-20 text-center text-gray-600 font-orbitron uppercase text-sm tracking-widest">No entries found in the database yet.</td>
                                        </tr>
                                    ) : topTeams.sort((a, b) => a.rank - b.rank).map((team) => (
                                        <tr key={team._id} className="border-b border-white/5 hover:bg-neon-red/5 transition-all group">
                                            <td className={`py-5 pl-4 font-black text-lg ${team.rank === 1 ? 'text-yellow-500' : team.rank === 2 ? 'text-gray-300' : team.rank === 3 ? 'text-orange-500' : 'text-neon-red'}`}>
                                                #{team.rank}
                                            </td>
                                            <td className="py-5 font-bold text-white group-hover:text-neon-red transition-colors">{team.name}</td>
                                            <td className="py-5 text-center font-mono text-gray-400 group-hover:text-white transition-colors">{team.kills}</td>
                                            <td className="py-5 text-right pr-4 font-black text-xl text-white group-hover:text-neon-red transition-colors">{team.points}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Leaderboard;
