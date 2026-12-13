const Mentor = require("../models/Mentor");

// CREATE MENTOR
const createMentor = async (req, res) => {
    try {
        const mentor = await Mentor.create(req.body);

        res.status(201).json({
            message: "Mentor Created Successfully",
            mentor
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET ALL MENTORS
const getAllMentors = async (req, res) => {
    try {
        const mentors = await Mentor.find();

        res.status(200).json(mentors);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET MENTOR BY ID
const getMentorById = async (req, res) => {
    try {
        const mentor = await Mentor.findById(req.params.id);

        if (!mentor) {
            return res.status(404).json({
                message: "Mentor Not Found"
            });
        }

        res.status(200).json(mentor);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE MENTOR
const updateMentor = async (req, res) => {
    try {
        const mentor = await Mentor.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!mentor) {
            return res.status(404).json({
                message: "Mentor Not Found"
            });
        }

        res.status(200).json({
            message: "Mentor Updated Successfully",
            mentor
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// DELETE MENTOR
const deleteMentor = async (req, res) => {
    try {
        const mentor = await Mentor.findById(req.params.id);

        if (!mentor) {
            return res.status(404).json({
                message: "Mentor Not Found"
            });
        }

        await Mentor.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Mentor Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createMentor,
    getAllMentors,
    getMentorById,
    updateMentor,
    deleteMentor
};
