import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Image from '@/models/Image';

export async function POST(req) {
    try {
        await dbConnect();
        const formData = await req.formData();
        const file = formData.get('image');

        if (!file) {
            return NextResponse.json({ message: 'No file uploaded' }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        const newImage = new Image({
            name: file.name,
            data: buffer,
            contentType: file.type,
        });

        const savedImage = await newImage.save();

        return NextResponse.json({
            message: 'Image uploaded successfully',
            imageUrl: `/api/upload/${savedImage._id}`,
            imageId: savedImage._id
        }, { status: 201 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: 'Server Error' }, { status: 500 });
    }
}

export async function GET() {
    try {
        await dbConnect();
        const images = await Image.find({}).select('-data');
        const imageList = images.map(img => ({
            name: img.name,
            url: `/api/upload/${img._id}`,
            id: img._id
        }));
        return NextResponse.json(imageList);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: 'Server Error' }, { status: 500 });
    }
}
