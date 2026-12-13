const Investor = require("../models/Investor");

// CREATE INVESTOR
const createInvestor = async (req, res) => {
    try {

        const investor = await Investor.create(req.body);

        res.status(201).json({
            message: "Investor Created Successfully",
            investor
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// GET ALL INVESTORS
const getAllInvestors = async (req, res) => {
    try {

        const investors = await Investor.find();

        res.status(200).json(investors);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    createInvestor,
    getAllInvestors
};