'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { toast } from 'react-toastify';
import Link from 'next/link';

const Registration = () => {
    const router = useRouter();
    const { id } = useParams();
    const [userInfo, setUserInfo] = useState(null);
    const [tournament, setTournament] = useState(null);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('userInfo'));
        if (!user) {
            router.push('/login');
            toast.error("Authentication required to enlist");
        } else {
            setUserInfo(user);
        }
        fetchTournament();
    }, [id, router]);

    const fetchTournament = async () => {
        try {
            const res = await fetch(`/api/tournaments/${id}`);
            const data = await res.json();
            if (res.ok) {
                setTournament(data);
            } else {
                toast.error(data.message || "Intelligence failure");
            }
        } catch (error) {
            toast.error("Connection lost");
        } finally {
            setFetching(false);
        }
    };

    const handleRegister = async () => {
        if (!userInfo || !userInfo.teamName) {
            toast.error("Please create a team profile first!");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(`/api/tournaments/${id}/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userInfo.token}`,
                }
            });

            const data = await response.json();

            if (response.ok) {
                toast.success(data.message || 'Registration pending approval!');
                router.push('/tournaments');
            } else {
                toast.error(data.message || 'Registration failed');
            }
        } catch (error) {
            console.error('Registration Error:', error);
            toast.error('Failed to connect to server');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return (
        <div className="min-h-screen flex items-center justify-center bg-deep-charcoal">
            <div className="w-12 h-12 border-4 border-neon-red border-t-transparent rounded-full animate-spin shadow-[0_0_20px_rgba(255,0,60,0.5)]"></div>
        </div>
    );

    if (!tournament) return (
        <div className="min-h-screen pt-32 px-4 flex flex-col items-center bg-deep-charcoal">
            <h1 className="text-2xl font-black text-white font-orbitron uppercase tracking-widest animate-pulse">404: TARGET NOT FOUND</h1>
            <Link href="/tournaments" className="mt-6 text-neon-red font-black uppercase tracking-widest hover:underline">Return to Base</Link>
        </div>
    );

    return (
        <div className="min-h-screen pt-32 pb-20 px-4 flex flex-col items-center bg-deep-charcoal relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-neon-red/10 to-transparent pointer-events-none"></div>
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-neon-red/5 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>

            <div className="max-w-xl w-full glass-panel border border-white/10 rounded-2xl p-8 box-glow relative z-10 bg-black/20">
                <div className="flex items-center gap-3 mb-8">
                    <span className="w-1 h-8 bg-neon-red"></span>
                    <h1 className="text-2xl font-black text-white font-orbitron uppercase tracking-widest italic">Tournament Enlistment</h1>
                </div>

                <div className="space-y-8">
                    <div className="bg-black/40 p-6 rounded-xl border border-white/5 space-y-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-[10px] uppercase text-gray-500 font-black tracking-widest mb-1 font-orbitron">Operation Designation</p>
                                <h3 className="text-xl font-bold text-white uppercase tracking-tight">{tournament.title}</h3>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] uppercase text-gray-500 font-black tracking-widest mb-1 font-orbitron">Enlistment Status</p>
                                <span className={`text-[11px] font-black px-2 py-0.5 rounded ${tournament.isRegistrationOpen ? 'bg-green-600/20 text-green-400 border border-green-500/30' : 'bg-red-600/20 text-red-500 border border-red-600/30'}`}>
                                    {tournament.isRegistrationOpen ? 'OPEN' : 'CLOSED'}
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                            <div>
                                <p className="text-[9px] uppercase text-gray-500 font-black tracking-widest mb-1">Combat Date</p>
                                <p className="text-sm font-bold text-white">{new Date(tournament.date).toLocaleDateString('en-GB')} | {tournament.time}</p>
                            </div>
                            <div>
                                <p className="text-[9px] uppercase text-gray-500 font-black tracking-widest mb-1">Entry Fee</p>
                                <p className="text-sm font-bold text-neon-red">{tournament.entryFee}</p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] uppercase text-gray-500 font-black tracking-widest">Operator Verification</span>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Squad Name</p>
                                    <p className="text-lg font-black text-white leading-none italic">{userInfo?.teamName || 'NO TEAM ASSIGNED'}</p>
                                </div>
                                {!userInfo?.teamName && (
                                    <Link href="/profile" className="text-[10px] font-black text-neon-red hover:underline uppercase tracking-widest">Update Profile</Link>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Status Message if Pending */}
                    {tournament.pendingPlayers && tournament.pendingPlayers.some(p => p === userInfo?._id || p._id === userInfo?._id) && (
                        <div className="mt-8 bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-xl text-center">
                            <p className="text-yellow-500 text-xs font-black uppercase tracking-widest mb-1">Status: Pending Approval</p>
                            <p className="text-gray-400 text-[10px]">Your enlistment is awaiting command verification. Check your email.</p>
                        </div>
                    )}

                    <div className="pt-6 border-t border-white/5">
                        <button
                            onClick={handleRegister}
                            disabled={loading || !tournament.isRegistrationOpen || (tournament.pendingPlayers && tournament.pendingPlayers.some(p => p === userInfo?._id || p._id === userInfo?._id))}
                            className={`w-full py-5 rounded-xl text-sm font-black uppercase tracking-[0.25em] transition-all duration-300 relative group overflow-hidden ${loading || !tournament.isRegistrationOpen || (tournament.pendingPlayers && tournament.pendingPlayers.some(p => p === userInfo?._id || p._id === userInfo?._id))
                                ? 'bg-gray-800 text-gray-500 cursor-not-allowed border border-white/5 shadow-none'
                                : 'bg-neon-red text-white border border-neon-red hover:bg-red-700 hover:shadow-[0_0_30px_rgba(255,0,60,0.4)]'
                                }`}
                        >
                            <span className="relative z-10">{loading ? 'PROVISIONING...' : (tournament.pendingPlayers && tournament.pendingPlayers.some(p => p === userInfo?._id || p._id === userInfo?._id) ? 'ENLISTMENT PENDING' : (tournament.isRegistrationOpen ? 'CONFIRM ENLISTMENT' : 'REGISTRATION CLOSED'))}</span>
                            <div className="absolute top-0 left-0 w-full h-full bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                        </button>
                        <p className="text-[9px] text-center text-gray-600 font-bold uppercase mt-6 tracking-widest">
                            By confirming, you agree to follow the standard engagement directives.
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-10 text-center">
                <Link href="/tournaments" className="text-[10px] font-black text-gray-500 hover:text-white transition-colors uppercase tracking-[0.3em] flex items-center gap-2">
                    <svg className="w-3 h-3 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                    ABORT MISSION
                </Link>
            </div>
        </div>
    );
};

export default Registration;
