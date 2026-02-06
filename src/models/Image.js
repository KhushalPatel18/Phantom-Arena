import mongoose from 'mongoose';

const imageSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    data: {
        type: Buffer,
        required: true,
    },
    contentType: {
        type: String,
        required: true,
    }
}, {
    timestamps: true,
});

const Image = mongoose.models.Image || mongoose.model('Image', imageSchema);

export default Image;
