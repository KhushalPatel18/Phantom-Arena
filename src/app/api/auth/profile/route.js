import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { protect } from '@/lib/auth';
import generateToken from '@/utils/generateToken';

export async function PUT(req) {
    try {
        const userFound = await protect(req);
        if (!userFound) {
            return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
        }

        await dbConnect();
        const user = await User.findById(userFound._id);

        if (user) {
            const body = await req.json();
            user.teamName = body.teamName || user.teamName;
            user.players = body.players || user.players;

            let updatedUser = await user.save();
            updatedUser = await User.findById(updatedUser._id).populate('registeredTournaments');

            return NextResponse.json({
                _id: updatedUser._id,
                username: updatedUser.username,
                email: updatedUser.email,
                gameUid: updatedUser.gameUid,
                isAdmin: updatedUser.isAdmin,
                teamName: updatedUser.teamName,
                players: updatedUser.players,
                registeredTournaments: updatedUser.registeredTournaments,
                token: generateToken(updatedUser._id),
            });
        } else {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
