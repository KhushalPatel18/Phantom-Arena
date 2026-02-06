'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

const Profile = () => {
    const router = useRouter();
    const [userInfo, setUserInfo] = useState(null);
    const [teamData, setTeamData] = useState({
        teamName: '',
        players: [{ ign: '', uid: '' }]
    });
    const [loadingTournaments, setLoadingTournaments] = useState(true);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('userInfo'));
        if (!user) {
            router.push('/auth');
            return;
        }

        setUserInfo(user);
        setTeamData({
            teamName: user.teamName || '',
            players: user.players && user.players.length > 0 ? user.players : [{ ign: '', uid: '' }]
        });

        const fetchFreshProfile = async () => {
            try {
                const response = await fetch('/api/auth/profile', {
                    method: 'PUT',
                    headers: {
                        'Authorization': `Bearer ${user.token}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({}) // Sending empty to get fresh data
                });
                const data = await response.json();
                if (response.ok) {
                    setUserInfo(data);
                    localStorage.setItem('userInfo', JSON.stringify(data));
                }
            } catch (error) {
                console.error("Error fetching fresh profile:", error);
            } finally {
                setLoadingTournaments(false);
            }
        };

        fetchFreshProfile();
    }, [router]);

    const handleTeamChange = (e) => {
        setTeamData({ ...teamData, [e.target.name]: e.target.value });
    };

    const handlePlayerChange = (index, field, value) => {
        const newPlayers = [...teamData.players];
        newPlayers[index][field] = value;
        setTeamData({ ...teamData, players: newPlayers });
    };

    const addPlayer = () => {
        setTeamData({ ...teamData, players: [...teamData.players, { ign: '', uid: '' }] });
    };

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        toast.info("Logged out successfully");
        router.push('/');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('/api/auth/profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userInfo.token}`,
                },
                body: JSON.stringify(teamData),
            });
            const data = await response.json();
            if (response.ok) {
                localStorage.setItem('userInfo', JSON.stringify(data));
                setUserInfo(data);
                toast.success('Profile Updated Successfully!');
            } else {
                toast.error(data.message || 'Update Failed');
            }
        } catch (error) {
            console.error(error);
            toast.error('Error updating profile');
        }
    };

    if (!userInfo) return <div className="text-white text-center pt-24">Loading...</div>;

    return (
        <div className="min-h-screen pt-24 pb-20 px-4 flex justify-center bg-deep-charcoal">
            <div className="max-w-4xl w-full glass-panel border border-white/10 rounded-2xl p-8 box-glow relative z-10">
                <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
                    <div>
                        <h1 className="text-3xl font-black text-white uppercase font-orbitron">USER PROFILE</h1>
                        <p className="text-gray-400">Welcome back, <span className="text-neon-red font-bold">{userInfo.username}</span></p>
                    </div>
                    <button onClick={handleLogout} className="bg-red-900/50 hover:bg-red-800 text-white px-4 py-2 rounded text-sm transition-colors border border-red-500/30 font-bold">
                        LOGOUT
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* User Info */}
                    <div className="bg-black/40 p-6 rounded-xl border border-white/5">
                        <h2 className="text-xl font-bold text-white mb-4 font-orbitron uppercase">PLAYER PROFILE</h2>
                        <div className="space-y-4 text-gray-300">
                            <div>
                                <span className="text-gray-500 uppercase text-[10px] font-bold block mb-1">Email</span>
                                <p className="bg-black/20 p-2 rounded border border-white/5">{userInfo.email}</p>
                            </div>
                            <div>
                                <span className="text-gray-500 uppercase text-[10px] font-bold block mb-1">Game UID</span>
                                <p className="bg-black/20 p-2 rounded border border-white/5">{userInfo.gameUid}</p>
                            </div>
                            <div>
                                <span className="text-gray-500 uppercase text-[10px] font-bold block mb-1">Role</span>
                                <p className="bg-black/20 p-2 rounded border border-white/5">{userInfo.isAdmin ? 'ADMINISTRATOR' : 'PLAYER'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Team Info */}
                    <div className="bg-black/40 p-6 rounded-xl border border-white/5">
                        <h2 className="text-xl font-bold text-white mb-4 font-orbitron uppercase">TEAM SETUP</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Team Name</label>
                                <input
                                    type="text"
                                    name="teamName"
                                    value={teamData.teamName}
                                    onChange={handleTeamChange}
                                    className="w-full bg-black/50 border border-white/10 rounded px-3 py-2 text-white text-sm focus:border-neon-red outline-none transition-all"
                                    placeholder="Enter Team Name"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Teammates</label>
                                <div className="max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                                    {teamData.players.map((player, index) => (
                                        <div key={index} className="flex gap-2 mb-2">
                                            <input
                                                type="text"
                                                placeholder="IGN"
                                                value={player.ign}
                                                onChange={(e) => handlePlayerChange(index, 'ign', e.target.value)}
                                                className="w-1/2 bg-black/50 border border-white/10 rounded px-3 py-2 text-white text-xs focus:border-neon-red outline-none transition-all"
                                            />
                                            <input
                                                type="text"
                                                placeholder="UID"
                                                value={player.uid}
                                                onChange={(e) => handlePlayerChange(index, 'uid', e.target.value)}
                                                className="w-1/2 bg-black/50 border border-white/10 rounded px-3 py-2 text-white text-xs focus:border-neon-red outline-none transition-all"
                                            />
                                        </div>
                                    ))}
                                </div>
                                <button type="button" onClick={addPlayer} className="text-xs text-neon-red hover:text-white transition-colors mt-2 font-bold">+ ADD TEAMMATE</button>
                            </div>

                            <button type="submit" className="w-full bg-neon-red hover:bg-red-700 text-white font-bold py-3 rounded transition-all box-glow-hover uppercase tracking-widest text-sm">
                                SAVE TEAM SETTINGS
                            </button>
                        </form>
                    </div>
                </div>

                {/* Registered Tournaments Section */}
                <div className="mt-8 bg-black/40 p-6 rounded-xl border border-white/5">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3 font-orbitron uppercase">
                        <span className="w-2 h-6 bg-neon-red rounded-full"></span>
                        MY TOURNAMENTS
                    </h2>

                    {loadingTournaments ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[1, 2].map(i => (
                                <div key={i} className="bg-white/5 rounded-lg p-4 border border-white/5 space-y-3 animate-pulse">
                                    <div className="h-5 bg-white/10 w-3/4 rounded"></div>
                                    <div className="flex justify-between">
                                        <div className="h-3 bg-white/10 w-1/4 rounded"></div>
                                        <div className="h-3 bg-white/10 w-1/4 rounded"></div>
                                    </div>
                                    <div className="h-8 bg-white/10 w-full rounded mt-2"></div>
                                </div>
                            ))}
                        </div>
                    ) : !userInfo.registeredTournaments || userInfo.registeredTournaments.length === 0 ? (
                        <div className="text-center py-12 border-2 border-dashed border-white/5 rounded-xl bg-black/20">
                            <p className="text-gray-500 mb-6 text-sm">Negative. You haven't registered for any tournaments yet.</p>
                            <button
                                onClick={() => router.push('/tournaments')}
                                className="text-xs font-bold text-neon-red hover:text-white transition-colors uppercase tracking-widest border border-neon-red/50 px-6 py-3 rounded hover:bg-neon-red/10"
                            >
                                Browse Tournaments
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {userInfo.registeredTournaments.map((tourney) => (
                                <div key={tourney._id} className="bg-black/30 rounded-lg p-5 border border-white/5 hover:border-neon-red/30 transition-all group">
                                    <h3 className="text-white font-bold mb-2 truncate group-hover:text-neon-red transition-colors">{tourney.title}</h3>
                                    <div className="flex justify-between items-center text-[10px] text-gray-400 mb-4">
                                        <span className="bg-black/40 px-2 py-1 rounded border border-white/5">{new Date(tourney.date).toLocaleDateString('en-GB')}</span>
                                        <span className={`px-2 py-1 rounded text-[8px] font-black uppercase tracking-tighter ${tourney.status === 'upcoming' ? 'bg-blue-900/50 text-blue-300 border border-blue-500/30' : 'bg-green-900/50 text-green-300 border border-green-500/30'}`}>
                                            {tourney.status}
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => router.push(`/tournaments`)}
                                        className="w-full bg-white/5 hover:bg-neon-red text-white text-[10px] font-bold py-2 rounded transition-all border border-white/10 hover:border-transparent uppercase tracking-wider"
                                    >
                                        TOURNAMENT INFO
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
