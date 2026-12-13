const Startup = require("../models/startup");
const Mentor = require("../models/Mentor");
const Investor = require("../models/Investor");

const getDashboardStats = async (req, res) => {
    try {

        const startupCount = await Startup.countDocuments();
        const mentorCount = await Mentor.countDocuments();
        const investorCount = await Investor.countDocuments();

        res.status(200).json({
            startups: startupCount,
            mentors: mentorCount,
            investors: investorCount
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = { getDashboardStats };