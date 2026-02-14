import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Calendar, Clock, Trophy, Users, Info, DollarSign } from 'lucide-react';

const TournamentDetailModal = ({ tourney, onClose, getImageUrl, userInfo, onShowResult }) => {
    if (!tourney) return null;

    const isRegistered = userInfo && tourney.registeredPlayers?.some(p => p._id === userInfo._id || p === userInfo._id);
    const isPending = userInfo && tourney.pendingPlayers?.some(p => p._id === userInfo._id || p === userInfo._id);
    const isFull = tourney.registeredPlayers?.length >= (tourney.maxSlots || 100);

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-xl transition-all animate-in fade-in" onClick={onClose}>
            <div className="relative max-w-4xl w-full max-h-[85vh] md:max-h-[90vh] overflow-hidden rounded-3xl border border-white/10 shadow-2xl bg-[#0a0a0a] flex flex-col md:flex-row mt-10 md:mt-0" onClick={e => e.stopPropagation()}>
                {/* Close Button */}
                <button
                    className="absolute top-4 right-4 text-white bg-black/50 hover:bg-neon-red rounded-full p-2 transition-all z-[210] group border border-white/10"
                    onClick={onClose}
                >
                    <X size={24} className="group-hover:scale-110 transition-transform" />
                </button>

                {/* Left: Big Image */}
                <div className="md:w-1/2 h-64 md:h-auto relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent z-10 md:bg-gradient-to-r md:from-transparent md:to-[#0a0a0a]"></div>
                    <Image
                        src={getImageUrl(tourney.image)}
                        alt={tourney.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute bottom-6 left-6 z-20">
                        <span className="bg-neon-red text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-lg shadow-neon-red/20 mb-3 block w-fit">
                            {tourney.game}
                        </span>
                        <h2 className="text-3xl md:text-4xl font-black text-white font-orbitron leading-tight drop-shadow-2xl">
                            {tourney.title}
                        </h2>
                    </div>
                </div>

                {/* Right: Details */}
                <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto custom-scrollbar flex flex-col">
                    <div className="space-y-6 flex-grow">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                                <p className="text-gray-500 text-[9px] uppercase font-black tracking-widest mb-2 flex items-center gap-2">
                                    <Trophy size={12} className="text-neon-red" /> Prize Pool
                                </p>
                                <p className="text-2xl font-black text-neon-red font-orbitron">{tourney.prizePool || tourney.prize}</p>
                            </div>
                            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                                <p className="text-gray-500 text-[9px] uppercase font-black tracking-widest mb-2 flex items-center gap-2">
                                    <DollarSign size={12} className="text-neon-red" /> Entry Fee
                                </p>
                                <p className="text-xl font-bold text-white font-orbitron">{tourney.entryFee || 'Free'}</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                    <Calendar size={18} className="text-neon-red" />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-black tracking-tighter text-gray-500">Tournament Date</p>
                                    <p className="font-bold">{new Date(tourney.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                    <Clock size={18} className="text-neon-red" />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-black tracking-tighter text-gray-500">Match Time</p>
                                    <p className="font-bold">{tourney.time}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                    <Users size={18} className="text-neon-red" />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-black tracking-tighter text-gray-500">Capacity</p>
                                    <p className="font-bold">{tourney.registeredPlayers?.length || 0} / {tourney.maxSlots || 100} Slots Filled</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                    <Info size={18} className="text-neon-red" />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-black tracking-tighter text-gray-500">Match Mode</p>
                                    <p className="font-bold uppercase">{tourney.mode}</p>
                                </div>
                            </div>
                        </div>

                        {tourney.description && (
                            <div className="pt-4 mt-6 border-t border-white/5 text-gray-400 text-sm leading-relaxed">
                                <p className="text-[10px] uppercase font-black tracking-widest text-gray-500 mb-3 block">Description</p>
                                {tourney.description}
                            </div>
                        )}
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/10">
                        {tourney.status === 'completed' && tourney.resultImage ? (
                            <div className="space-y-4">
                                <div className="w-full py-4 bg-yellow-600/20 text-yellow-500 border border-yellow-600/40 font-black rounded-xl text-center uppercase tracking-widest cursor-default">
                                    TOURNAMENT COMPLETED
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (onShowResult) onShowResult(getImageUrl(tourney.resultImage));
                                        onClose();
                                    }}
                                    className="w-full py-4 bg-white/5 hover:bg-yellow-600 text-white font-black rounded-xl text-center uppercase tracking-widest transition-all border border-white/10"
                                >
                                    VIEW RESULTS
                                </button>
                            </div>
                        ) : isRegistered ? (
                            <div className="w-full py-4 bg-green-600/20 text-green-500 border border-green-600/40 font-black rounded-xl text-center uppercase tracking-widest">
                                REGISTERED SUCCESSFULLY
                            </div>
                        ) : isPending ? (
                            <div className="w-full py-4 bg-yellow-600/20 text-yellow-500 border border-yellow-600/40 font-black rounded-xl text-center uppercase tracking-widest animate-pulse">
                                APPROVAL PENDING
                            </div>
                        ) : (tourney.isRegistrationOpen && !isFull) ? (
                            <Link
                                href={`/register/${tourney._id}`}
                                className="w-full py-4 bg-neon-red hover:bg-red-700 text-white font-black rounded-xl text-center uppercase tracking-widest transition-all shadow-lg shadow-red-900/40 block"
                                onClick={(e) => e.stopPropagation()}
                            >
                                REGISTER NOW
                            </Link>
                        ) : (
                            <div className="w-full py-3.5 bg-white/5 text-gray-500 border border-white/10 font-black rounded-xl text-center uppercase tracking-widest cursor-not-allowed text-xs">
                                {!tourney.isRegistrationOpen ? 'REGISTRATION CLOSED' : 'CAPACITY FULL'}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TournamentDetailModal;
