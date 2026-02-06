import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Tournament from '@/models/Tournament';
import Image from '@/models/Image';
import { protect, admin } from '@/lib/auth';
import mongoose from 'mongoose';

export async function GET(req, { params }) {
    try {
        const { id } = await params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: 'Tournament not found (Invalid ID)' }, { status: 404 });
        }

        await dbConnect();
        const tournament = await Tournament.findById(id)
            .populate('registeredPlayers', 'username email teamName gameUid')
            .populate('pendingPlayers', 'username email teamName gameUid');
        if (tournament) {
            return NextResponse.json(tournament);
        } else {
            return NextResponse.json({ message: 'Tournament not found' }, { status: 404 });
        }
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}

export async function PUT(req, { params }) {
    try {
        const user = await protect(req);
        if (!admin(user)) {
            return NextResponse.json({ message: 'Not authorized as an admin' }, { status: 401 });
        }

        const { id } = await params;
        await dbConnect();
        const { title, description, date, time, prizePool, game, mode, entryFee, maxSlots, image, isRegistrationOpen, status } = await req.json();
        const tournament = await Tournament.findById(id);

        if (tournament) {
            tournament.title = title || tournament.title;
            tournament.description = description || tournament.description;
            tournament.date = date || tournament.date;
            tournament.time = time || tournament.time;
            tournament.prizePool = prizePool || tournament.prizePool;
            tournament.game = game || tournament.game;
            tournament.mode = mode || tournament.mode;
            tournament.entryFee = entryFee || tournament.entryFee;
            tournament.maxSlots = maxSlots || tournament.maxSlots;
            tournament.image = image || tournament.image;
            tournament.status = status || tournament.status;

            if (typeof isRegistrationOpen !== 'undefined') {
                tournament.isRegistrationOpen = isRegistrationOpen;
            }

            const updatedTournament = await tournament.save();
            return NextResponse.json(updatedTournament);
        } else {
            return NextResponse.json({ message: 'Tournament not found' }, { status: 404 });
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
        const tournament = await Tournament.findById(id);

        if (tournament) {
            const deleteImageByUrl = async (url) => {
                if (url && url.includes('/api/upload/')) {
                    const parts = url.split('/api/upload/');
                    if (parts.length === 2) {
                        const imageId = parts[1];
                        try {
                            await Image.findByIdAndDelete(imageId);
                        } catch (err) {
                            console.error(`Failed to delete image ${imageId}`, err);
                        }
                    }
                }
            };

            if (tournament.image) await deleteImageByUrl(tournament.image);
            if (tournament.resultImage) await deleteImageByUrl(tournament.resultImage);

            await tournament.deleteOne();
            return NextResponse.json({ message: 'Tournament and associated images removed' });
        } else {
            return NextResponse.json({ message: 'Tournament not found' }, { status: 404 });
        }
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
