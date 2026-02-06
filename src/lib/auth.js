import jwt from 'jsonwebtoken';
import User from '@/models/User';
import dbConnect from '@/lib/mongodb';

export const protect = async (req) => {
    let token;

    if (
        req.headers.get('authorization') &&
        req.headers.get('authorization').startsWith('Bearer')
    ) {
        try {
            token = req.headers.get('authorization').split(' ')[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            await dbConnect();
            const user = await User.findById(decoded.id).select('-password');
            return user;
        } catch (error) {
            console.error(error);
            return null;
        }
    }

    return null;
};

export const admin = (user) => {
    return user && user.isAdmin;
};
