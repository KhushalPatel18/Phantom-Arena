import mongoose from 'mongoose';

const tournamentSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    time: {
        type: String,
        required: true,
    },
    prizePool: {
        type: String,
        required: true,
    },
    game: {
        type: String,
        required: true,
    },
    mode: {
        type: String,
        required: true, // e.g. "Squad", "Solo"
    },
    entryFee: {
        type: String,
        default: "Free",
    },
    maxSlots: {
        type: Number,
        default: 100,
    },
    image: {
        type: String,
    },
    resultImage: {
        type: String,
    },
    status: {
        type: String,
        enum: ['upcoming', 'ongoing', 'completed'],
        default: 'upcoming',
    },
    isRegistrationOpen: {
        type: Boolean,
        default: true,
    },
    registeredPlayers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }],
    pendingPlayers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }],
    pointTable: [{
        teamName: String,
        points: Number,
        kills: Number,
        rank: Number,
    }],
}, {
    timestamps: true,
});

const Tournament = mongoose.models.Tournament || mongoose.model('Tournament', tournamentSchema);

export default Tournament;
