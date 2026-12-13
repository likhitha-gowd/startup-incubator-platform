const express = require("express");

const router = express.Router();

const {
    createMentor,
    getAllMentors,
    getMentorById,
    updateMentor,
    deleteMentor
} = require("../controllers/mentorController");

router.post("/", createMentor);

router.get("/", getAllMentors);

router.get("/:id", getMentorById);

router.put("/:id", updateMentor);

router.delete("/:id", deleteMentor);

module.exports = router;