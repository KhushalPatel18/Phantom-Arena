import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import crypto from 'crypto';
import nodemailer from 'nodemailer';

export async function POST(req) {
    try {
        await dbConnect();
        const { email } = await req.json();
        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        user.resetPasswordOtp = crypto
            .createHash('sha256')
            .update(otp)
            .digest('hex');

        user.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

        await user.save();

        const message = `Your password reset OTP is: ${otp}`;

        try {
            const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: process.env.EMAIL_USER,
                    pass: process.env.EMAIL_PASS,
                },
            });

            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: email,
                subject: 'Phantom Tour - Password Reset OTP',
                text: message,
            };

            await transporter.sendMail(mailOptions);

            return NextResponse.json({ success: true, data: 'OTP sent' });
        } catch (error) {
            console.error("Email send error:", error);
            user.resetPasswordOtp = undefined;
            user.resetPasswordExpire = undefined;
            await user.save();

            return NextResponse.json({ message: 'OTP could not be sent. Please check server logs.' }, { status: 500 });
        }
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
