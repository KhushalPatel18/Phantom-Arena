import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import generateToken from '@/utils/generateToken';

export async function POST(req) {
    try {
        await dbConnect();
        const { username, email, password, gameUid } = await req.json();

        const userExists = await User.findOne({ email });

        if (userExists) {
            return NextResponse.json({ message: 'User already exists' }, { status: 400 });
        }

        const gameUidExists = await User.findOne({ gameUid });
        if (gameUidExists) {
            return NextResponse.json({ message: 'Game UID already registered' }, { status: 400 });
        }

        const user = await User.create({
            username,
            email,
            password,
            gameUid,
        });

        if (user) {
            return NextResponse.json({
                _id: user._id,
                username: user.username,
                email: user.email,
                gameUid: user.gameUid,
                isAdmin: user.isAdmin,
                token: generateToken(user._id),
            }, { status: 201 });
        } else {
            return NextResponse.json({ message: 'Invalid user data' }, { status: 400 });
        }
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
