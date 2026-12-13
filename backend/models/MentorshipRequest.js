const mongoose = require("mongoose");

const mentorshipRequestSchema = new mongoose.Schema(
{
    startupId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Startup",
        required: true
    },

    mentorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Mentor",
        required: true
    },

    message: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ["Pending", "Accepted", "Rejected"],
        default: "Pending"
    }
},
{
    timestamps: true
}
);

module.exports = mongoose.model(
    "MentorshipRequest",
    mentorshipRequestSchema
);