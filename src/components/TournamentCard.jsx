import Link from 'next/link';
import Image from 'next/image';
import { Loader2 } from 'lucide-react';

const TournamentCard = ({ tourney, getImageUrl, userInfo, onShowResult, onSelect }) => {
    return (
        <div
            onClick={() => {
                if (tourney.status === 'completed' && tourney.resultImage) {
                    onShowResult(getImageUrl(tourney.resultImage));
                } else {
                    onSelect(tourney);
                }
            }}
            className="group glass-panel rounded-xl overflow-hidden hover:border-neon-red/50 transition-all duration-300 flex flex-col hover:shadow-[0_0_20px_rgba(255,0,60,0.15)] bg-black/20 cursor-pointer"
        >
            {/* Image & Status */}
            <div className="h-56 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent z-10"></div>
                <Image
                    src={getImageUrl(tourney.image)}
                    alt={tourney.title}
                    fill
                    className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <span className={`absolute top-4 right-4 z-20 text-[10px] font-black tracking-tighter px-3 py-1.5 rounded border ${!tourney.isRegistrationOpen || tourney.registeredPlayers?.length >= (tourney.maxSlots || 100) ? 'bg-gray-800 text-gray-400 border-white/5' : 'bg-neon-red text-white border-white/10 shadow-lg shadow-red-900/40'}`}>
                    {tourney.status === 'completed' ? 'MATCH COMPLETED' : (!tourney.isRegistrationOpen ? 'REGISTRATION CLOSED' : (tourney.registeredPlayers?.length >= (tourney.maxSlots || 100) ? 'CAPACITY FULL' : 'REGISTRATION OPEN'))}
                </span>
                <span className="absolute bottom-4 left-4 z-20 bg-black/70 backdrop-blur-md border border-white/10 text-white text-[10px] font-bold px-3 py-1.5 rounded flex items-center gap-2 uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> {tourney.game}
                </span>
            </div>

            {/* Content */}
            <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-neon-red transition-colors font-orbitron tracking-tight">{tourney.title}</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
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
                            onClick={(e) => {
                                e.stopPropagation();
                                onShowResult(getImageUrl(tourney.resultImage));
                            }}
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
                            onClick={(e) => e.stopPropagation()}
                            className="px-8 py-2.5 bg-white/5 hover:bg-neon-red text-white hover:shadow-lg hover:shadow-red-900/30 border border-white/10 hover:border-transparent font-black rounded uppercase tracking-widest text-[10px] transition-all duration-300"
                        >
                            REGISTER
                        </Link>
                    ) : (
                        <button disabled className="px-6 py-2.5 bg-white/5 text-gray-600 border border-white/5 font-bold rounded text-[10px] uppercase tracking-widest">
                            {tourney.registeredPlayers?.length >= (tourney.maxSlots || 100) ? 'FULL HOUSE' : 'REGISTRATION CLOSED'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TournamentCard;
