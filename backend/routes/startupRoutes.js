const express = require("express");

const router = express.Router();

const {
    createStartup,
    getAllStartups,
    getStartupById,
    updateStartup,
    deleteStartup
} = require("../controllers/startupController");

// GET ALL STARTUPS
router.get("/", getAllStartups);

// GET STARTUP BY ID
router.get("/:id", getStartupById);

// CREATE STARTUP
router.post("/", createStartup);

// UPDATE STARTUP
router.put("/:id", updateStartup);

// DELETE STARTUP
router.delete("/:id", deleteStartup);

module.exports = router;