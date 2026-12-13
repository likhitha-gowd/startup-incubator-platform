const express = require("express");

const router = express.Router();

const {
    createRequest,
    getAllRequests,
    updateRequestStatus,
    deleteRequest
} = require("../controllers/mentorshipRequestController");

router.post("/", createRequest);

router.get("/", getAllRequests);

router.put("/:id", updateRequestStatus);

router.delete("/:id", deleteRequest);

module.exports = router;