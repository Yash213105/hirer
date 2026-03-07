import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
    interviewId: {
        type: String,
        required: true,
        unique: true,
    },
    participants: [{
        clerkId: {
            type: String,
            required: true
        },
        joinedAt: {
            type: Date,
            default: Date.now
        }
    }],
    startTime: {
        type: Date,
        default: Date.now
    },
    endTime: {
        type: Date
    },
    status: {
        type: String,
        enum: ["active", "completed"],
        default: "active"
    }
}, { timestamps: true });

const Session = mongoose.model("session", sessionSchema);

export default Session;
