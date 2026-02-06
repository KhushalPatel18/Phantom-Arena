import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Tournament from '@/models/Tournament';
import User from '@/models/User';
import { protect } from '@/lib/auth';
import { sendRegistrationEmail } from '@/lib/email';

export async function POST(req, { params }) {
    try {
        const user = await protect(req);
        if (!user) {
            return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
        }

        const { id } = await params;
        await dbConnect();

        const tournament = await Tournament.findById(id);
        if (!tournament) {
            return NextResponse.json({ message: 'Tournament not found' }, { status: 404 });
        }

        if (!tournament.isRegistrationOpen) {
            return NextResponse.json({ message: 'Registration for this tournament is closed' }, { status: 400 });
        }

        const totalJoined = (tournament.registeredPlayers?.length || 0) + (tournament.pendingPlayers?.length || 0);
        if (totalJoined >= (tournament.maxSlots || 100)) {
            return NextResponse.json({ message: 'Tournament slots are full' }, { status: 400 });
        }

        // Check if already registered or pending
        const isRegistered = tournament.registeredPlayers?.some(p => p.toString() === user._id.toString());
        const isPending = tournament.pendingPlayers?.some(p => p.toString() === user._id.toString());

        if (isRegistered || isPending) {
            return NextResponse.json({
                message: isRegistered ? 'Already registered' : 'Registration already pending approval'
            }, { status: 400 });
        }

        // Add to pending
        tournament.pendingPlayers = tournament.pendingPlayers || [];
        tournament.pendingPlayers.push(user._id);
        await tournament.save();

        // Send Email
        const adminContact = process.env.ADMIN_CONTACT || "+91 00000 00000";
        await sendRegistrationEmail(user.email, user.username, tournament.title, adminContact);

        return NextResponse.json({
            message: 'Registration pending. Check your email for next steps.'
        });
    } catch (error) {
        console.error('Registration Error:', error);
        return NextResponse.json({ message: 'Server error: ' + error.message }, { status: 500 });
    }
}
