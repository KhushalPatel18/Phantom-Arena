import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Tournament from '@/models/Tournament';
import User from '@/models/User';
import { protect, admin } from '@/lib/auth';

const mockTournaments = [
    {
        title: "Phantom Cup Season 1",
        game: "Free Fire",
        mode: "Squad",
        prizePool: "₹50,000",
        date: new Date("2026-02-15"),
        description: "The ultimate squad battle.",
        registeredPlayers: [],
        status: "upcoming",
        image: "https://images.unsplash.com/photo-1593305841991-05c29736cef7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        entryFee: 0,
        maxSlots: 100
    },
    {
        title: "Squad Wars: Elite",
        game: "BGMI",
        mode: "Squad",
        prizePool: "₹1,00,000",
        date: new Date("2026-02-20"),
        description: "Elite warfare for the best squads.",
        registeredPlayers: [],
        status: "upcoming",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        entryFee: 500,
        maxSlots: 100
    },
    {
        title: "Sniper Legends",
        game: "Call of Duty",
        mode: "Solo",
        prizePool: "₹25,000",
        date: new Date("2026-02-28"),
        description: "One shot, one kill.",
        registeredPlayers: [],
        status: "upcoming",
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        entryFee: 200,
        maxSlots: 50
    },
    {
        title: "Weekly Scrims #42",
        game: "Free Fire",
        mode: "Squad",
        prizePool: "₹5,000",
        date: new Date(),
        description: "Weekly practice matches.",
        registeredPlayers: [],
        status: "completed",
        image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        entryFee: 0,
        maxSlots: 48
    }
];

export async function GET() {
    try {
        console.log("Connecting onto database...");
        await dbConnect();
        console.log("Database connected.");
        const count = await Tournament.countDocuments({});
        console.log("Tournament count:", count);

        if (count === 0) {
            await Tournament.insertMany(mockTournaments);
        }

        const tournaments = await Tournament.find({})
            .populate('registeredPlayers', 'username email teamName gameUid')
            .populate('pendingPlayers', 'username email teamName gameUid');
        return NextResponse.json(tournaments);
    } catch (error) {
        console.error("Tournament API Error:", error);
        return NextResponse.json({ message: error.message || "Unknown Error", stack: error.stack }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        const user = await protect(req);
        if (!admin(user)) {
            return NextResponse.json({ message: 'Not authorized as an admin' }, { status: 401 });
        }

        await dbConnect();
        const { title, description, date, time, prizePool, game, mode, entryFee, maxSlots, image } = await req.json();

        const tournament = new Tournament({
            title,
            description,
            date,
            time,
            prizePool,
            game,
            mode,
            entryFee: Number(entryFee) || 0,
            maxSlots: Number(maxSlots) || 100,
            image,
            isRegistrationOpen: true
        });

        const createdTournament = await tournament.save();
        return NextResponse.json(createdTournament, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
