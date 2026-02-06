import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Tournament from '@/models/Tournament';
import { protect, admin } from '@/lib/auth';

export async function PUT(req, { params }) {
    try {
        const user = await protect(req);
        if (!admin(user)) {
            return NextResponse.json({ message: 'Not authorized as an admin' }, { status: 401 });
        }

        const { id } = await params;
        await dbConnect();
        const { pointTable, resultImage } = await req.json();
        const tournament = await Tournament.findById(id);

        if (tournament) {
            if (pointTable) tournament.pointTable = pointTable;
            if (resultImage) tournament.resultImage = resultImage;
            await tournament.save();
            return NextResponse.json(tournament);
        } else {
            return NextResponse.json({ message: 'Tournament not found' }, { status: 404 });
        }
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
