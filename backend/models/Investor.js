const mongoose = require("mongoose");

const investorSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    company: {
        type: String,
        required: true
    },

    investmentRange: {
        type: String,
        required: true
    }
},
{
    timestamps: true
}
);

module.exports = mongoose.model("Investor", investorSchema);