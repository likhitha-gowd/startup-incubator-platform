const Startup = require("../models/startup");

// CREATE STARTUP
const createStartup = async (req, res) => {
    try {
        const { title, description, industry } = req.body;

        const startup = await Startup.create({
            title,
            description,
            industry,
            founder: req.user?.id
        });

        res.status(201).json({
            message: "Startup Created Successfully",
            startup
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET ALL STARTUPS
const getAllStartups = async (req, res) => {
    try {
        const startups = await Startup.find();

        res.status(200).json(startups);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET STARTUP BY ID
const getStartupById = async (req, res) => {
    try {
        const startup = await Startup.findById(req.params.id);

        if (!startup) {
            return res.status(404).json({
                message: "Startup not found"
            });
        }

        res.status(200).json(startup);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE STARTUP
const updateStartup = async (req, res) => {
    try {
        const startup = await Startup.findById(req.params.id);

        if (!startup) {
            return res.status(404).json({
                message: "Startup not found"
            });
        }

        startup.title = req.body.title || startup.title;
        startup.description = req.body.description || startup.description;
        startup.industry = req.body.industry || startup.industry;

        const updatedStartup = await startup.save();

        res.status(200).json({
            message: "Startup Updated Successfully",
            updatedStartup
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// DELETE STARTUP
const deleteStartup = async (req, res) => {
    try {
        const startup = await Startup.findById(req.params.id);

        if (!startup) {
            return res.status(404).json({
                message: "Startup not found"
            });
        }

        await startup.deleteOne();

        res.status(200).json({
            message: "Startup Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createStartup,
    getAllStartups,
    getStartupById,
    updateStartup,
    deleteStartup
};