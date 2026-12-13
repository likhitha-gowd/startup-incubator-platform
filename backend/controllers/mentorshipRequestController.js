const MentorshipRequest = require("../models/MentorshipRequest");

// CREATE REQUEST
const createRequest = async (req, res) => {
    try {

        const request = await MentorshipRequest.create(req.body);

        res.status(201).json({
            message: "Request Sent Successfully",
            request
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// GET ALL REQUESTS
const getAllRequests = async (req, res) => {
    try {

        const requests = await MentorshipRequest.find()
            .populate("startupId")
            .populate("mentorId");

        res.status(200).json(requests);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// UPDATE REQUEST STATUS
const updateRequestStatus = async (req, res) => {
    try {

        const request = await MentorshipRequest.findById(req.params.id);

        if (!request) {
            return res.status(404).json({
                message: "Request not found"
            });
        }

        request.status = req.body.status;

        await request.save();

        res.status(200).json({
            message: "Status Updated Successfully",
            request
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};
// DELETE REQUEST
const deleteRequest = async (req, res) => {
    try {

        const request = await MentorshipRequest.findById(req.params.id);

        if (!request) {
            return res.status(404).json({
                message: "Request not found"
            });
        }

        await request.deleteOne();

        res.status(200).json({
            message: "Request Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    createRequest,
    getAllRequests,
    updateRequestStatus,
    deleteRequest
};