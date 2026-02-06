import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Tournament from '@/models/Tournament';
import User from '@/models/User';
import { protect, admin } from '@/lib/auth';

export async function POST(req, { params }) {
    try {
        const user = await protect(req);
        if (!admin(user)) {
            return NextResponse.json({ message: 'Not authorized as admin' }, { status: 401 });
        }

        const { id } = await params;
        const { userId, action } = await req.json(); // action: 'approve' or 'reject'

        await dbConnect();
        const tournament = await Tournament.findById(id);

        if (!tournament) {
            return NextResponse.json({ message: 'Tournament not found' }, { status: 404 });
        }

        if (action === 'approve') {
            // Remove from pending
            tournament.pendingPlayers = tournament.pendingPlayers.filter(p => p.toString() !== userId);

            // Add to registered if not already there
            if (!tournament.registeredPlayers.includes(userId)) {
                tournament.registeredPlayers.push(userId);
            }

            // Update User record
            const foundUser = await User.findById(userId);
            if (foundUser) {
                foundUser.registeredTournaments = foundUser.registeredTournaments || [];
                if (!foundUser.registeredTournaments.includes(tournament._id)) {
                    foundUser.registeredTournaments.push(tournament._id);
                    await foundUser.save();
                }
            }

            // Close registration if full
            if (tournament.registeredPlayers.length >= (tournament.maxSlots || 100)) {
                tournament.isRegistrationOpen = false;
            }
        } else if (action === 'reject') {
            // Simply remove from pending
            tournament.pendingPlayers = tournament.pendingPlayers.filter(p => p.toString() !== userId);
        }

        await tournament.save();
        return NextResponse.json({ message: `Registration ${action}d successfully` });
    } catch (error) {
        console.error('Approval Error:', error);
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
