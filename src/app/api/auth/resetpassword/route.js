import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import crypto from 'crypto';
import generateToken from '@/utils/generateToken';

export async function PUT(req) {
    try {
        await dbConnect();
        const { email, otp, password } = await req.json();

        const resetPasswordOtp = crypto
            .createHash('sha256')
            .update(otp)
            .digest('hex');

        const user = await User.findOne({
            email,
            resetPasswordOtp,
            resetPasswordExpire: { $gt: Date.now() },
        });

        if (!user) {
            return NextResponse.json({ message: 'Invalid OTP or expired' }, { status: 400 });
        }

        user.password = password;
        user.resetPasswordOtp = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();

        return NextResponse.json({
            success: true,
            data: 'Password Reset Success',
            token: generateToken(user._id),
        }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
