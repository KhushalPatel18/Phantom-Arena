import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import generateToken from '@/utils/generateToken';

export async function POST(req) {
    try {
        await dbConnect();
        const { email, password } = await req.json();

        const user = await User.findOne({ email }).populate('registeredTournaments');

        if (user && (await user.matchPassword(password))) {
            return NextResponse.json({
                _id: user._id,
                username: user.username,
                email: user.email,
                gameUid: user.gameUid,
                isAdmin: user.isAdmin,
                teamName: user.teamName,
                players: user.players,
                registeredTournaments: user.registeredTournaments,
                token: generateToken(user._id),
            });
        } else {
            return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 });
        }
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
