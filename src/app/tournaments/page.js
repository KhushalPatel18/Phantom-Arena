import React from 'react';
import dbConnect from '@/lib/mongodb';
import Tournament from '@/models/Tournament';
import TournamentList from '@/components/TournamentList';

// Force dynamic rendering since we are fetching data from DB that changes
export const dynamic = 'force-dynamic';

async function getTournaments() {
    await dbConnect();
    // Fetch only Free Fire tournaments as per original logic
    const tournaments = await Tournament.find({ game: 'Free Fire' }).lean();

    // Convert _id and dates to string to avoid serialization issues
    return tournaments.map(tourney => ({
        ...tourney,
        _id: tourney._id.toString(),
        date: tourney.date.toISOString(),
        time: tourney.time,
        registeredPlayers: tourney.registeredPlayers?.map(id => id.toString()) || [],
        pendingPlayers: tourney.pendingPlayers?.map(id => id.toString()) || [],
        pointTable: tourney.pointTable?.map(point => ({
            ...point,
            _id: point._id ? point._id.toString() : undefined, // Check if _id exists (it usually does for subdocs)
        })) || [],
        createdAt: tourney.createdAt?.toISOString(),
        updatedAt: tourney.updatedAt?.toISOString(),
    }));
}

const Tournaments = async () => {
    const tournaments = await getTournaments();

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

                <TournamentList initialTournaments={tournaments} />
            </div>
        </div>
    );
};

export default Tournaments;
