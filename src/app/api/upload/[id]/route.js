import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Image from '@/models/Image';

export async function GET(req, { params }) {
    try {
        const { id } = await params;
        await dbConnect();
        const image = await Image.findById(id);

        if (!image) {
            return NextResponse.json({ message: 'Image not found' }, { status: 404 });
        }

        return new NextResponse(image.data, {
            headers: {
                'Content-Type': image.contentType,
            },
        });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: 'Image not found' }, { status: 404 });
    }
}
