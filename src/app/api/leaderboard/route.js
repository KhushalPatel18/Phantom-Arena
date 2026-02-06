import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Leaderboard from '@/models/Leaderboard';
import { protect, admin } from '@/lib/auth';

export async function GET() {
    try {
        await dbConnect();
        const leaderboard = await Leaderboard.find({}).sort({ rank: 1 });
        return NextResponse.json(leaderboard);
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        const user = await protect(req);
        if (!admin(user)) {
            return NextResponse.json({ message: 'Not authorized as an admin' }, { status: 401 });
        }

        await dbConnect();
        const { rank, name, kills, points } = await req.json();

        const entry = new Leaderboard({
            rank,
            name,
            kills,
            points,
        });

        const createdEntry = await entry.save();
        return NextResponse.json(createdEntry, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
