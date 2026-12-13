const express = require("express");

const router = express.Router();

const {
    createInvestor,
    getAllInvestors
} = require("../controllers/investorController");

router.post("/", createInvestor);

router.get("/", getAllInvestors);

module.exports = router;