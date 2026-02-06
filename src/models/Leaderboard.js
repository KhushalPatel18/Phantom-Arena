import mongoose from 'mongoose';

const leaderboardSchema = mongoose.Schema({
    rank: {
        type: Number,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    kills: {
        type: Number,
        required: true,
        default: 0,
    },
    points: {
        type: Number,
        required: true,
        default: 0,
    },
}, {
    timestamps: true,
});

const Leaderboard = mongoose.models.Leaderboard || mongoose.model('Leaderboard', leaderboardSchema);

export default Leaderboard;
