'use client';

import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

const AdminDashboard = () => {
    const router = useRouter();
    const [userInfo, setUserInfo] = useState(null);
    const [tournaments, setTournaments] = useState([]);
    const [view, setView] = useState('list'); // 'list', 'create', 'edit-results', 'leaderboard', 'edit', 'registrations'
    const [loading, setLoading] = useState(false);
    const [leaderboardData, setLeaderboardData] = useState([]);
    const [newLeaderboardEntry, setNewLeaderboardEntry] = useState({ rank: '', name: '', kills: '', points: '' });
    const [editingEntry, setEditingEntry] = useState(null);

    // Form States
    const [newTournament, setNewTournament] = useState({
        title: '', game: 'Free Fire', mode: 'Squad', prizePool: '',
        entryFee: 'Free', maxSlots: 100, date: '', time: '', description: '', image: '',
        isRegistrationOpen: true, status: 'upcoming'
    });

    const [imageSource, setImageSource] = useState('url'); // 'url', 'upload', 'storage'
    const [uploading, setUploading] = useState(false);
    const [uploadedImages, setUploadedImages] = useState([]);

    const [selectedTournament, setSelectedTournament] = useState(null);
    const [pointTableData, setPointTableData] = useState([]);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('userInfo'));
        if (!user || !user.isAdmin) {
            router.push('/');
            toast.error("Access Denied: High Clearance Required");
        } else {
            setUserInfo(user);
            fetchTournaments();
            fetchLeaderboard();
        }
    }, [router]);

    const fetchLeaderboard = async () => {
        try {
            const res = await fetch('/api/leaderboard');
            const data = await res.json();
            setLeaderboardData(data);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchTournaments = async () => {
        try {
            const res = await fetch('/api/tournaments');
            const data = await res.json();
            setTournaments(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        if (imageSource === 'storage') {
            const fetchImages = async () => {
                try {
                    const res = await fetch('/api/upload');
                    const data = await res.json();
                    setUploadedImages(data);
                } catch (error) {
                    console.error(error);
                }
            };
            fetchImages();
        }
    }, [imageSource]);

    const getImageUrl = (imagePath) => {
        if (!imagePath) return "";
        return imagePath;
    };

    const uploadFileHandler = async (e, type = 'tournamentImage') => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);
        setUploading(true);

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${userInfo.token}`
                },
                body: formData,
            });

            if (!res.ok) {
                throw new Error('Image upload failed');
            }

            const data = await res.json();
            if (type === 'tournamentImage') {
                setNewTournament({ ...newTournament, image: data.imageUrl });
            } else if (type === 'resultImage') {
                setSelectedTournament({ ...selectedTournament, resultImage: data.imageUrl });
            }
            toast.success('Image secure. Uploaded.');
        } catch (error) {
            toast.error(error.message || 'Error uploading image');
        } finally {
            setUploading(false);
        }
    };

    const openLeaderboardEditor = (tournament) => {
        setSelectedTournament(tournament);
        if (tournament.pointTable && tournament.pointTable.length > 0) {
            setPointTableData(tournament.pointTable);
        } else {
            setPointTableData([{ teamName: '', points: 0, kills: 0, rank: 1 }]);
        }
        setView('edit-results');
    };

    const handlePointTableChange = (index, field, value) => {
        const newData = [...pointTableData];
        newData[index][field] = value;
        setPointTableData(newData);
    };

    const addPointTableRow = () => {
        setPointTableData([...pointTableData, { teamName: '', points: 0, kills: 0, rank: pointTableData.length + 1 }]);
    };

    const saveLeaderboard = async () => {
        if (!selectedTournament) return;
        try {
            const res = await fetch(`/api/tournaments/${selectedTournament._id}/results`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userInfo.token}`
                },
                body: JSON.stringify({
                    pointTable: pointTableData,
                    resultImage: selectedTournament.resultImage,
                })
            });
            if (res.ok) {
                toast.success("Leaderboard Updated.");
                fetchTournaments();
                setView('list');
            } else {
                toast.error("Process failed");
            }
        } catch (error) {
            toast.error("Error saving leaderboard");
        }
    };

    const handleCreateTournament = async (e) => {
        e.preventDefault();
        setLoading(true);
        const isEdit = view === 'edit';
        const url = isEdit ? `/api/tournaments/${selectedTournament._id}` : `/api/tournaments`;
        const method = isEdit ? 'PUT' : 'POST';

        try {
            const res = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userInfo.token}`
                },
                body: JSON.stringify(newTournament)
            });
            if (res.ok) {
                toast.success(isEdit ? "Tournament Updated." : "Tournament Created.");
                setNewTournament({ title: '', game: 'Free Fire', mode: 'Squad', prizePool: '', entryFee: 'Free', maxSlots: 100, date: '', time: '', description: '', image: '', isRegistrationOpen: true, status: 'upcoming' });
                fetchTournaments();
                setView('list');
                setSelectedTournament(null);
            } else {
                toast.error(isEdit ? "Update failed" : "Initialization failed");
            }
        } catch (error) {
            toast.error("Error processing request");
        } finally {
            setLoading(false);
        }
    };

    const handleEditClick = (tournament) => {
        setSelectedTournament(tournament);
        setNewTournament({
            title: tournament.title,
            game: tournament.game,
            mode: tournament.mode,
            prizePool: tournament.prizePool,
            entryFee: tournament.entryFee,
            maxSlots: tournament.maxSlots,
            date: tournament.date ? tournament.date.split('T')[0] : '',
            time: tournament.time || '',
            description: tournament.description,
            image: tournament.image,
            isRegistrationOpen: tournament.isRegistrationOpen,
            status: tournament.status
        });
        setView('edit');
    };

    const handleDeleteTournament = async (id) => {
        if (!window.confirm("Delete this tournament permanently?")) return;
        try {
            const res = await fetch(`/api/tournaments/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${userInfo.token}`
                }
            });
            if (res.ok) {
                toast.success("Tournament Deleted.");
                fetchTournaments();
            }
        } catch (error) {
            toast.error("Termination failed");
        }
    };

    const handleRegistrationAction = async (tournamentId, userId, action) => {
        try {
            const res = await fetch(`/api/tournaments/${tournamentId}/approve`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userInfo.token}`
                },
                body: JSON.stringify({ userId, action })
            });

            if (res.ok) {
                toast.success(`User ${action}d successfully`);
                fetchTournaments(); // Refresh data
            } else {
                const data = await res.json();
                toast.error(data.message || "Action failed");
            }
        } catch (error) {
            toast.error("Process failure");
        }
    };

    const openRegistrationManager = (tournament) => {
        setSelectedTournament(tournament);
        setView('registrations');
    };

    return (
        <div className="min-h-screen pt-24 pb-20 px-4 flex flex-col items-center bg-deep-charcoal">
            <div className="max-w-6xl w-full glass-panel border border-white/10 rounded-2xl p-8 box-glow relative z-10 bg-black/20">
                <div className="flex flex-col md:flex-row justify-between items-center mb-10 border-b border-white/10 pb-6 gap-6">
                    <div>
                        <h1 className="text-3xl font-black text-white font-orbitron uppercase tracking-tighter">PHANTOM <span className="text-neon-red">ADMIN PANEL</span></h1>
                        <p className="text-gray-500 text-xs font-bold mt-1 uppercase tracking-widest">Tournament Management | Admin: {userInfo?.username}</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-2">
                        <button onClick={() => setView('list')} className={`px-5 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${view === 'list' ? 'bg-neon-red text-white shadow-lg shadow-red-900/40' : 'text-gray-500 hover:text-white border border-white/5 bg-white/5'}`}>Tournaments</button>
                        <button onClick={() => setView('leaderboard')} className={`px-5 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${view === 'leaderboard' ? 'bg-neon-red text-white shadow-lg shadow-red-900/40' : 'text-gray-500 hover:text-white border border-white/5 bg-white/5'}`}>Leaderboard</button>
                        <button onClick={() => setView('create')} className={`px-5 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${view === 'create' || view === 'edit' ? 'bg-neon-red text-white shadow-lg shadow-red-900/40' : 'text-gray-500 hover:text-white border border-white/5 bg-white/5'}`}>+ NEW TOURNAMENT</button>
                    </div>
                </div>

                {/* LIST VIEW */}
                {view === 'list' && (
                    <div className="overflow-x-auto custom-scrollbar">
                        <table className="w-full text-left text-gray-300">
                            <thead className="text-[10px] uppercase bg-black/40 text-gray-500 font-black tracking-[0.2em]">
                                <tr>
                                    <th className="px-6 py-4">Tournament Title</th>
                                    <th className="px-6 py-4">Game</th>
                                    <th className="px-6 py-4">Date & Time</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {tournaments.length > 0 ? tournaments.map(t => (
                                    <tr key={t._id} className="hover:bg-neon-red/5 transition-all group">
                                        <td className="px-6 py-5 font-bold text-white group-hover:text-neon-red transition-colors">{t.title}</td>
                                        <td className="px-6 py-5 font-mono text-xs text-gray-400">{t.game}</td>
                                        <td className="px-6 py-5 text-[11px] font-bold text-gray-300">{new Date(t.date).toLocaleDateString('en-GB')} <span className="text-gray-600">|</span> {t.time}</td>
                                        <td className="px-6 py-5">
                                            <div className="flex flex-col gap-1.5">
                                                <span className={`px-2 py-1 rounded-[4px] text-[9px] font-black text-center border ${t.status === 'upcoming' ? 'bg-blue-900/20 text-blue-400 border-blue-500/30' : t.status === 'ongoing' ? 'bg-orange-900/20 text-orange-400 border-orange-500/30' : 'bg-green-900/20 text-green-400 border-green-500/30'}`}>
                                                    {t.status.toUpperCase()}
                                                </span>
                                                <span className={`px-2 py-0.5 rounded-[4px] text-[8px] font-black text-center border ${t.isRegistrationOpen ? 'bg-green-600/10 text-green-500 border-green-600/20' : 'bg-red-600/10 text-red-500 border-red-600/20'}`}>
                                                    {t.isRegistrationOpen ? 'REGISTRATION OPEN' : 'REGISTRATION CLOSED'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-right flex items-center justify-end gap-3">
                                            <button onClick={() => openRegistrationManager(t)} className="p-2 text-green-500 hover:bg-green-500/10 rounded transition-all" title="Manage Registrations"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354l1.107 3.18h3.346l-2.708 1.967 1.034 3.18-2.779-2.019-2.779 2.02 1.034-3.181-2.708-1.967h3.346L12 4.354zM12 2a1 1 0 00-1 1v1a1 1 0 102 0V3a1 1 0 00-1-1zM4 9a1 1 0 100 2h1a1 1 0 100-2H4zm15 0a1 1 0 100 2h1a1 1 0 100-2h-1zM5 15a1 1 0 100 2h1a1 1 0 100-2H5zm14 0a1 1 0 100 2h1a1 1 0 100-2h-1zM12 18a1 1 0 100 2v1a1 1 0 102 0v-1a1 1 0 100-2z" /></svg></button>
                                            <button onClick={() => handleEditClick(t)} className="p-2 text-blue-500 hover:bg-blue-500/10 rounded transition-all"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg></button>
                                            <button onClick={() => openLeaderboardEditor(t)} className="p-2 text-yellow-500 hover:bg-yellow-500/10 rounded transition-all"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg></button>
                                            <button onClick={() => handleDeleteTournament(t._id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded transition-all"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-20 text-center text-gray-600 font-orbitron uppercase tracking-widest text-sm italic">No tournaments found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* CREATE/EDIT VIEW */}
                {(view === 'create' || view === 'edit') && (
                    <form onSubmit={handleCreateTournament} className="max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4">
                        <div className="flex items-center gap-3 mb-8">
                            <span className="w-1 h-8 bg-neon-red"></span>
                            <h2 className="text-2xl text-white font-black font-orbitron uppercase tracking-widest">{view === 'edit' ? 'Edit Tournament' : 'Create New Tournament'}</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-black/20 p-8 rounded-2xl border border-white/5">
                            <div className="md:col-span-2">
                                <label className="block text-[10px] uppercase text-gray-500 font-black tracking-widest mb-2">Tournament Title</label>
                                <input type="text" className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-red outline-none transition-all"
                                    value={newTournament.title} onChange={e => setNewTournament({ ...newTournament, title: e.target.value })} required />
                            </div>

                            <div>
                                <label className="block text-[10px] uppercase text-gray-500 font-black tracking-widest mb-2">Game</label>
                                <input type="text" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-gray-500 cursor-not-allowed font-bold"
                                    value="Free Fire" readOnly />
                            </div>

                            <div>
                                <label className="block text-[10px] uppercase text-gray-500 font-black tracking-widest mb-2">Game Mode</label>
                                <select className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-red outline-none transition-all uppercase text-sm font-bold appearance-none"
                                    value={newTournament.mode} onChange={e => setNewTournament({ ...newTournament, mode: e.target.value })}>
                                    <option>Squad</option>
                                    <option>Duo</option>
                                    <option>Solo</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-[10px] uppercase text-gray-500 font-black tracking-widest mb-2">Prize Pool</label>
                                <input type="text" className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-red outline-none transition-all font-bold text-neon-red"
                                    value={newTournament.prizePool} onChange={e => setNewTournament({ ...newTournament, prizePool: e.target.value })} required />
                            </div>

                            <div>
                                <label className="block text-[10px] uppercase text-gray-500 font-black tracking-widest mb-2">Entry Fee</label>
                                <input type="text" className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-red outline-none transition-all font-bold text-yellow-500"
                                    value={newTournament.entryFee} onChange={e => setNewTournament({ ...newTournament, entryFee: e.target.value })} required />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] uppercase text-gray-500 font-black tracking-widest mb-2">Tournament Date</label>
                                    <input type="date" className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-red outline-none transition-all text-xs"
                                        value={newTournament.date} onChange={e => setNewTournament({ ...newTournament, date: e.target.value })} required />
                                </div>
                                <div>
                                    <label className="block text-[10px] uppercase text-gray-500 font-black tracking-widest mb-2">Start Time</label>
                                    <input type="time" className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-red outline-none transition-all text-xs"
                                        value={newTournament.time} onChange={e => setNewTournament({ ...newTournament, time: e.target.value })} required />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[10px] uppercase text-gray-500 font-black tracking-widest mb-2">Tournament Status</label>
                                <select className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-red outline-none transition-all uppercase text-xs font-bold appearance-none"
                                    value={newTournament.status} onChange={e => setNewTournament({ ...newTournament, status: e.target.value })}>
                                    <option value="upcoming">Upcoming</option>
                                    <option value="ongoing">Ongoing</option>
                                    <option value="completed">Completed</option>
                                </select>
                            </div>

                            <div className="flex items-center justify-between border border-white/5 bg-black/40 rounded-lg px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <input type="checkbox" id="regOpen" className="w-5 h-5 rounded bg-black/50 border-white/10 accent-neon-red cursor-pointer"
                                        checked={newTournament.isRegistrationOpen} onChange={e => setNewTournament({ ...newTournament, isRegistrationOpen: e.target.checked })} />
                                    <label htmlFor="regOpen" className="text-[10px] uppercase text-gray-300 font-black tracking-widest cursor-pointer">Registration Open</label>
                                </div>
                                <div className="w-24">
                                    <label className="block text-[8px] uppercase text-gray-500 font-black tracking-widest mb-1 text-center">Max Slots</label>
                                    <input type="number" className="w-full bg-black/60 border border-white/10 rounded-md px-2 py-1.5 text-white text-center text-sm font-bold focus:border-neon-red outline-none"
                                        value={newTournament.maxSlots} onChange={e => setNewTournament({ ...newTournament, maxSlots: parseInt(e.target.value) })} required />
                                </div>
                            </div>

                            <div className="md:col-span-2 space-y-4 pt-4">
                                <label className="block text-[10px] uppercase text-gray-500 font-black tracking-widest">Visual Asset Source</label>
                                <div className="grid grid-cols-3 gap-2">
                                    <button type="button" onClick={() => setImageSource('url')}
                                        className={`py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all border ${imageSource === 'url' ? 'bg-neon-red/10 border-neon-red text-neon-red' : 'bg-black/40 border-white/5 text-gray-500'}`}>
                                        EXTERNAL URL
                                    </button>
                                    <button type="button" onClick={() => setImageSource('upload')}
                                        className={`py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all border ${imageSource === 'upload' ? 'bg-neon-red/10 border-neon-red text-neon-red' : 'bg-black/40 border-white/5 text-gray-500'}`}>
                                        LOCAL UPLOAD
                                    </button>
                                    <button type="button" onClick={() => setImageSource('storage')}
                                        className={`py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all border ${imageSource === 'storage' ? 'bg-neon-red/10 border-neon-red text-neon-red' : 'bg-black/40 border-white/5 text-gray-500'}`}>
                                        VAULT SECURE
                                    </button>
                                </div>

                                {imageSource === 'url' && (
                                    <input type="text" className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-white text-xs font-mono focus:border-neon-red outline-none"
                                        value={newTournament.image} onChange={e => setNewTournament({ ...newTournament, image: e.target.value })} placeholder="https://cloud.storage.com/asset..." />
                                )}

                                {imageSource === 'upload' && (
                                    <div className="flex gap-4">
                                        <div className="flex-grow">
                                            <input type="file" className="block w-full text-xs text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-[10px] file:font-black file:uppercase file:bg-white/5 file:text-white hover:file:bg-white/10 file:cursor-pointer"
                                                onChange={uploadFileHandler} />
                                        </div>
                                        {uploading && <div className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-neon-red border-t-transparent rounded-full animate-spin"></div><span className="text-[10px] text-neon-red font-black uppercase animate-pulse">In Progress...</span></div>}
                                    </div>
                                )}

                                {imageSource === 'storage' && (
                                    <div className="grid grid-cols-4 md:grid-cols-6 gap-3 bg-black/40 border border-white/5 p-4 rounded-xl max-h-48 overflow-y-auto custom-scrollbar">
                                        {uploadedImages.length > 0 ? uploadedImages.map((img) => (
                                            <div key={img.url} onClick={() => setNewTournament({ ...newTournament, image: img.url })}
                                                className={`cursor-pointer rounded-lg overflow-hidden border-2 aspect-video transition-all ${newTournament.image === img.url ? 'border-neon-red scale-95 shadow-[0_0_10px_rgba(255,0,60,0.5)]' : 'border-white/5 hover:border-white/20'}`}>
                                                <img src={getImageUrl(img.url)} alt="Vault Asset" className="w-full h-full object-cover" />
                                            </div>
                                        )) : <p className="col-span-full py-10 text-center text-[10px] text-gray-600 uppercase font-black tracking-widest">VAULT EMPTY</p>}
                                    </div>
                                )}
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-[10px] uppercase text-gray-500 font-black tracking-widest mb-2">Tournament Description</label>
                                <textarea className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-white h-32 focus:border-neon-red outline-none transition-all text-sm resize-none custom-scrollbar"
                                    value={newTournament.description} onChange={e => setNewTournament({ ...newTournament, description: e.target.value })} required />
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button type="button" onClick={() => { setView('list'); setSelectedTournament(null); }} className="flex-grow bg-white/5 hover:bg-white/10 text-white font-black py-4 rounded-xl uppercase tracking-[.25em] text-xs transition-all border border-white/5">
                                ABORT
                            </button>
                            <button type="submit" disabled={loading} className="flex-[2] bg-neon-red hover:bg-red-700 text-white font-black py-4 rounded-xl uppercase tracking-[.25em] text-xs transition-all shadow-lg shadow-red-900/40 disabled:opacity-50">
                                {loading ? 'PROCESSING...' : (view === 'edit' ? 'SAVE CHANGES' : 'CREATE TOURNAMENT')}
                            </button>
                        </div>
                    </form>
                )}

                {/* EDIT LEADERBOARD VIEW */}
                {view === 'edit-results' && selectedTournament && (
                    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
                            <div className="flex items-center gap-3">
                                <span className="w-1 h-10 bg-yellow-500"></span>
                                <div>
                                    <h2 className="text-2xl text-white font-black font-orbitron uppercase tracking-widest italic">TOURNAMENT RESULTS</h2>
                                    <p className="text-yellow-500 text-[10px] font-black uppercase tracking-widest mt-1">Recording Combat Results: {selectedTournament.title}</p>
                                </div>
                            </div>
                            <button onClick={addPointTableRow} className="bg-white/5 hover:bg-white/10 text-white text-[10px] font-black uppercase tracking-widest px-6 py-3 rounded-lg border border-white/5 transition-all">+ Add Squad</button>
                        </div>

                        <div className="bg-black/20 rounded-2xl border border-white/5 p-8 mb-8">
                            <div className="grid grid-cols-12 gap-4 mb-6 text-[8px] uppercase font-black text-gray-600 tracking-widest px-4">
                                <div className="col-span-1">Rank</div>
                                <div className="col-span-5">Team Name</div>
                                <div className="col-span-2 text-center">Eliminations</div>
                                <div className="col-span-2 text-center">Score</div>
                                <div className="col-span-2"></div>
                            </div>

                            <div className="space-y-3 custom-scrollbar max-h-[400px] pr-2">
                                {pointTableData.map((row, index) => (
                                    <div key={index} className="grid grid-cols-12 gap-4 items-center bg-black/40 p-3 rounded-xl border border-white/5 group hover:border-yellow-500/30 transition-all">
                                        <div className="col-span-1 text-yellow-500 font-black text-sm italic">#{index + 1}</div>
                                        <div className="col-span-5">
                                            <input type="text" placeholder="Squad Name" className="w-full bg-transparent border-b border-white/10 focus:border-yellow-500 py-1 text-white text-sm font-bold outline-none transition-all"
                                                value={row.teamName} onChange={e => handlePointTableChange(index, 'teamName', e.target.value)} />
                                        </div>
                                        <div className="col-span-2">
                                            <input type="number" placeholder="0" className="w-full bg-black/60 border border-white/5 rounded px-3 py-1.5 text-white text-center text-xs font-mono focus:border-yellow-500 outline-none"
                                                value={row.kills} onChange={e => handlePointTableChange(index, 'kills', e.target.value)} />
                                        </div>
                                        <div className="col-span-2">
                                            <input type="number" placeholder="0" className="w-full bg-black/60 border border-white/5 rounded px-3 py-1.5 text-white text-center text-xs font-mono font-bold text-yellow-500"
                                                value={row.points} onChange={e => handlePointTableChange(index, 'points', e.target.value)} />
                                        </div>
                                        <div className="col-span-2 text-right">
                                            <button onClick={() => {
                                                const newData = pointTableData.filter((_, i) => i !== index);
                                                setPointTableData(newData);
                                            }} className="text-gray-700 hover:text-red-500 transition-colors p-2"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-black/20 rounded-2xl border border-white/5 p-8 mb-10">
                            <label className="block text-[10px] uppercase text-gray-500 font-black tracking-widest mb-6">Tournament Result Image</label>
                            <div className="flex flex-wrap gap-2 mb-6">
                                <button type="button" onClick={() => setImageSource('url')}
                                    className={`px-5 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all border ${imageSource === 'url' ? 'bg-yellow-500/10 border-yellow-500 text-yellow-500' : 'bg-black/40 border-white/5 text-gray-500'}`}>
                                    LINK
                                </button>
                                <button type="button" onClick={() => setImageSource('upload')}
                                    className={`px-5 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all border ${imageSource === 'upload' ? 'bg-yellow-500/10 border-yellow-500 text-yellow-500' : 'bg-black/40 border-white/5 text-gray-500'}`}>
                                    UPLOAD
                                </button>
                                <button type="button" onClick={() => setImageSource('storage')}
                                    className={`px-5 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all border ${imageSource === 'storage' ? 'bg-yellow-500/10 border-yellow-500 text-yellow-500' : 'bg-black/40 border-white/5 text-gray-500'}`}>
                                    SECURE VAULT
                                </button>
                            </div>

                            {imageSource === 'url' && (
                                <input type="text" className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-white text-xs font-mono focus:border-yellow-500 outline-none"
                                    value={selectedTournament.resultImage || ''} onChange={e => setSelectedTournament({ ...selectedTournament, resultImage: e.target.value })} placeholder="https://recon.evidence/results..." />
                            )}

                            {imageSource === 'upload' && (
                                <div className="flex gap-4">
                                    <input type="file" className="block w-full text-xs text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-[10px] file:font-black file:uppercase file:bg-white/5 file:text-white hover:file:bg-white/10 file:cursor-pointer"
                                        onChange={(e) => uploadFileHandler(e, 'resultImage')} />
                                    {uploading && <div className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin"></div><span className="text-[10px] text-yellow-500 font-black uppercase animate-pulse">Scanning...</span></div>}
                                </div>
                            )}

                            {imageSource === 'storage' && (
                                <div className="grid grid-cols-4 md:grid-cols-6 gap-3 bg-black/40 border border-white/5 p-4 rounded-xl max-h-48 overflow-y-auto custom-scrollbar">
                                    {uploadedImages.map((img) => (
                                        <div key={img.url} onClick={() => setSelectedTournament({ ...selectedTournament, resultImage: img.url })}
                                            className={`cursor-pointer rounded-lg overflow-hidden border-2 aspect-video transition-all ${selectedTournament.resultImage === img.url ? 'border-yellow-500 scale-95' : 'border-white/5 hover:border-white/20'}`}>
                                            <img src={getImageUrl(img.url)} alt="Evidence" className="w-full h-full object-cover" />
                                        </div>
                                    ))}
                                </div>
                            )}

                            {selectedTournament.resultImage && (
                                <div className="mt-8 flex flex-col items-center bg-black/20 p-4 rounded-xl border border-white/5">
                                    <p className="text-[8px] uppercase text-gray-600 font-black tracking-widest mb-4">Evidence Preview</p>
                                    <img src={getImageUrl(selectedTournament.resultImage)} alt="Result Preview" className="max-h-64 rounded-lg shadow-2xl border border-white/10" />
                                </div>
                            )}
                        </div>

                        <div className="flex justify-end gap-6 items-center border-t border-white/5 pt-8">
                            <button onClick={() => { setView('list'); setSelectedTournament(null); }} className="text-xs font-black uppercase tracking-widest text-gray-600 hover:text-white transition-all underline underline-offset-8 decoration-gray-800 hover:decoration-white">DISCARD CHANGES</button>
                            <button onClick={saveLeaderboard} className="bg-yellow-600 hover:bg-yellow-500 text-black font-black px-10 py-4 rounded-xl text-xs uppercase tracking-[0.2em] transition-all shadow-lg shadow-yellow-900/20">
                                SAVE RESULTS
                            </button>
                        </div>
                    </div>
                )}

                {/* LEADERBOARD MANAGER VIEW */}
                {view === 'leaderboard' && (
                    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4">
                        <div className="flex items-center gap-3">
                            <span className="w-1 h-10 bg-neon-red"></span>
                            <div>
                                <h2 className="text-2xl text-white font-black font-orbitron uppercase tracking-widest text-glow">GLOBAL LEADERBOARD</h2>
                                <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mt-1">Global Leaderboard Management</p>
                            </div>
                        </div>

                        <div className="bg-black/20 p-8 rounded-2xl border border-white/5 max-w-4xl mx-auto shadow-xl">
                            <h3 className="text-sm text-white font-black uppercase tracking-widest mb-8 border-b border-white/5 pb-4 flex items-center justify-between">
                                {editingEntry ? 'EDIT LEADERBOARD ENTRY' : 'ADD LEADERBOARD ENTRY'}
                                {editingEntry && <span className="text-[8px] bg-blue-900/30 text-blue-400 px-2 py-1 rounded">EDITING ID: {editingEntry._id.slice(-6)}</span>}
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
                                <div>
                                    <label className="block text-[8px] text-gray-500 uppercase font-black tracking-widest mb-2">Rank</label>
                                    <input type="number" placeholder="#" className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-red outline-none text-center font-black"
                                        value={newLeaderboardEntry.rank} onChange={e => setNewLeaderboardEntry({ ...newLeaderboardEntry, rank: e.target.value })} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-[8px] text-gray-500 uppercase font-black tracking-widest mb-2">Team Name</label>
                                    <input type="text" placeholder="Designation" className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-red outline-none font-bold"
                                        value={newLeaderboardEntry.name} onChange={e => setNewLeaderboardEntry({ ...newLeaderboardEntry, name: e.target.value })} />
                                </div>
                                <div className="grid grid-cols-2 gap-3 md:col-span-1">
                                    <div>
                                        <label className="block text-[8px] text-gray-500 uppercase font-black tracking-widest mb-2">Kills</label>
                                        <input type="number" placeholder="0" className="w-full bg-black/60 border border-white/10 rounded-lg px-2 py-3 text-white focus:border-neon-red outline-none text-center font-mono"
                                            value={newLeaderboardEntry.kills} onChange={e => setNewLeaderboardEntry({ ...newLeaderboardEntry, kills: e.target.value })} />
                                    </div>
                                    <div>
                                        <label className="block text-[8px] text-gray-500 uppercase font-black tracking-widest mb-2">Points</label>
                                        <input type="number" placeholder="0" className="w-full bg-black/60 border border-white/10 rounded-lg px-2 py-3 text-white focus:border-neon-red outline-none text-center font-mono font-bold text-neon-red"
                                            value={newLeaderboardEntry.points} onChange={e => setNewLeaderboardEntry({ ...newLeaderboardEntry, points: e.target.value })} />
                                    </div>
                                </div>
                                <div className="md:col-span-4 grid grid-cols-2 gap-4 mt-2">
                                    <button onClick={async () => {
                                        const method = editingEntry ? 'PUT' : 'POST';
                                        const url = editingEntry ? `/api/leaderboard/${editingEntry._id}` : `/api/leaderboard`;
                                        try {
                                            const res = await fetch(url, {
                                                method,
                                                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${userInfo.token}` },
                                                body: JSON.stringify(newLeaderboardEntry)
                                            });
                                            if (res.ok) {
                                                toast.success("Entry Secure. Data Integrity Verified.");
                                                setNewLeaderboardEntry({ rank: '', name: '', kills: '', points: '' });
                                                setEditingEntry(null);
                                                fetchLeaderboard();
                                            }
                                        } catch (e) { toast.error("Transmission failed"); }
                                    }} className="bg-neon-red hover:bg-red-700 text-white font-black py-4 rounded-xl uppercase tracking-[0.2em] text-xs transition-all shadow-lg shadow-red-900/30">
                                        {editingEntry ? 'SAVE CHANGES' : 'SAVE ENTRY'}
                                    </button>
                                    <button onClick={() => { setEditingEntry(null); setNewLeaderboardEntry({ rank: '', name: '', kills: '', points: '' }); }}
                                        className={`bg-white/5 border border-white/5 py-4 rounded-xl text-gray-600 font-black uppercase tracking-[0.2em] text-[10px] transition-all ${editingEntry ? 'text-white border-white/20 bg-white/10 hover:bg-white/20' : 'cursor-not-allowed opacity-30 shadow-none'}`} disabled={!editingEntry}>
                                        RESET FORM
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Leaderboard Table */}
                        <div className="overflow-x-auto bg-black/20 rounded-2xl border border-white/5 shadow-inner p-1">
                            <table className="w-full text-left text-gray-300">
                                <thead className="text-[9px] uppercase bg-black/60 text-gray-600 font-black tracking-[0.3em]">
                                    <tr>
                                        <th className="px-8 py-5">Rank</th>
                                        <th className="px-8 py-5">Team Name</th>
                                        <th className="px-8 py-5 text-center">KILLS</th>
                                        <th className="px-8 py-5 text-center">Score</th>
                                        <th className="px-8 py-5 text-right pr-12">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {leaderboardData.length > 0 ? leaderboardData.sort((a, b) => a.rank - b.rank).map(entry => (
                                        <tr key={entry._id} className="hover:bg-neon-red/5 transition-all group">
                                            <td className={`px-8 py-5 font-black italic tracking-tighter text-xl ${entry.rank <= 3 ? (entry.rank === 1 ? 'text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.3)]' : entry.rank === 2 ? 'text-gray-400' : 'text-orange-700') : 'text-neon-red'}`}>
                                                #{entry.rank}
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-white group-hover:text-neon-red transition-all uppercase tracking-tight">{entry.name}</span>
                                                    <span className="text-[8px] text-gray-700 font-mono mt-0.5">AUTH_ID: {entry._id.slice(-10).toUpperCase()}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-5 text-center font-mono text-gray-500 font-bold">{entry.kills}</td>
                                            <td className="px-8 py-5 text-center font-black text-white group-hover:text-glow transition-all">{entry.points}</td>
                                            <td className="px-8 py-5 text-right pr-12 space-x-6">
                                                <button onClick={() => { setEditingEntry(entry); setNewLeaderboardEntry({ rank: entry.rank, name: entry.name, kills: entry.kills, points: entry.points }); }} className="text-blue-500 hover:text-blue-300 text-[10px] font-black uppercase tracking-widest transition-all">EDIT</button>
                                                <button onClick={async () => {
                                                    if (!window.confirm("Purge this record from global database?")) return;
                                                    try {
                                                        const res = await fetch(`/api/leaderboard/${entry._id}`, {
                                                            method: 'DELETE',
                                                            headers: { 'Authorization': `Bearer ${userInfo.token}` }
                                                        });
                                                        if (res.ok) { toast.success("Entry removed."); fetchLeaderboard(); }
                                                    } catch (e) { toast.error("Purge failed"); }
                                                }} className="text-red-900 group-hover:text-red-600 text-[10px] font-black uppercase tracking-widest transition-all">DELETE</button>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="5" className="px-8 py-20 text-center text-gray-700 font-orbitron uppercase tracking-widest text-sm italic">No leaderboard entries found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
                {/* REGISTRATIONS MANAGER VIEW */}
                {view === 'registrations' && selectedTournament && (
                    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4">
                        <div className="flex items-center justify-between border-b border-white/10 pb-6">
                            <div className="flex items-center gap-3">
                                <span className="w-1 h-10 bg-green-500"></span>
                                <div>
                                    <h2 className="text-2xl text-white font-black font-orbitron uppercase tracking-widest italic">MANAGE ENLISTMENTS</h2>
                                    <p className="text-green-500 text-[10px] font-black uppercase tracking-widest mt-1">{selectedTournament.title}</p>
                                </div>
                            </div>
                            <button onClick={() => setView('list')} className="text-xs font-black text-gray-500 hover:text-white uppercase tracking-widest transition-all">Back to List</button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                            {/* Pending List */}
                            <div className="space-y-6">
                                <h3 className="text-sm font-black text-neon-red uppercase tracking-[0.2em] flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-neon-red animate-pulse"></span>
                                    Pending Approval ({selectedTournament.pendingPlayers?.length || 0})
                                </h3>
                                <div className="space-y-4">
                                    {selectedTournament.pendingPlayers?.length > 0 ? selectedTournament.pendingPlayers.map(player => (
                                        <div key={player._id} className="bg-black/40 border border-white/5 p-5 rounded-xl flex items-center justify-between group hover:border-white/20 transition-all">
                                            <div>
                                                <p className="text-white font-black text-sm uppercase italic">{player.username}</p>
                                                <p className="text-gray-500 text-[10px] font-bold">{player.teamName || 'NO TEAM'} | {player.gameUid || 'NO UID'}</p>
                                                <p className="text-gray-600 text-[10px] mt-1">{player.email}</p>
                                            </div>
                                            <div className="flex gap-2">
                                                <button onClick={() => handleRegistrationAction(selectedTournament._id, player._id, 'approve')} className="bg-green-600/20 cursor-pointer text-green-400 border border-green-500/30 p-2 rounded hover:bg-green-600 hover:text-white transition-all">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                                </button>
                                                <button onClick={() => handleRegistrationAction(selectedTournament._id, player._id, 'reject')} className="bg-red-600/20 cursor-pointer text-red-500 border border-red-600/30 p-2 rounded hover:bg-red-600 hover:text-white transition-all">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                                </button>
                                            </div>
                                        </div>
                                    )) : (
                                        <div className="py-10 text-center bg-black/10 border border-white/5 border-dashed rounded-xl">
                                            <p className="text-xs text-gray-700 font-black uppercase tracking-widest italic">No operators in queue</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Confirmed List */}
                            <div className="space-y-6">
                                <h3 className="text-sm font-black text-green-500 uppercase tracking-[0.2em] flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                    Confirmed Operators ({selectedTournament.registeredPlayers?.length || 0} / {selectedTournament.maxSlots})
                                </h3>
                                <div className="space-y-4">
                                    {selectedTournament.registeredPlayers?.length > 0 ? selectedTournament.registeredPlayers.map(player => (
                                        <div key={player._id} className="bg-white/5 border border-white/5 p-5 rounded-xl flex items-center justify-between opacity-80">
                                            <div>
                                                <p className="text-white font-bold text-sm uppercase">{player.username}</p>
                                                <p className="text-gray-500 text-[10px]">{player.teamName || 'NO TEAM'} | {player.gameUid || 'NO UID'}</p>
                                            </div>
                                            <span className="text-[9px] font-black text-green-500 border border-green-500/20 px-2 py-0.5 rounded bg-green-500/5 tracking-widest">Approved</span>
                                        </div>
                                    )) : (
                                        <div className="py-10 text-center bg-black/10 border border-white/5 border-dashed rounded-xl">
                                            <p className="text-xs text-gray-700 font-black uppercase tracking-widest italic">Awaiting deployments</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
export default AdminDashboard;
