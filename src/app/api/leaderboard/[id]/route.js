import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Leaderboard from '@/models/Leaderboard';
import { protect, admin } from '@/lib/auth';

export async function PUT(req, { params }) {
    try {
        const user = await protect(req);
        if (!admin(user)) {
            return NextResponse.json({ message: 'Not authorized as an admin' }, { status: 401 });
        }

        const { id } = await params;
        await dbConnect();
        const { rank, name, kills, points } = await req.json();
        const entry = await Leaderboard.findById(id);

        if (entry) {
            entry.rank = rank || entry.rank;
            entry.name = name || entry.name;
            entry.kills = kills !== undefined ? kills : entry.kills;
            entry.points = points !== undefined ? points : entry.points;

            const updatedEntry = await entry.save();
            return NextResponse.json(updatedEntry);
        } else {
            return NextResponse.json({ message: 'Entry not found' }, { status: 404 });
        }
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}

export async function DELETE(req, { params }) {
    try {
        const user = await protect(req);
        if (!admin(user)) {
            return NextResponse.json({ message: 'Not authorized as an admin' }, { status: 401 });
        }

        const { id } = await params;
        await dbConnect();
        const entry = await Leaderboard.findById(id);

        if (entry) {
            await entry.deleteOne();
            return NextResponse.json({ message: 'Entry removed' });
        } else {
            return NextResponse.json({ message: 'Entry not found' }, { status: 404 });
        }
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
