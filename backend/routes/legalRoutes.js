
const express = require("express");
const router = express.Router();

const {
    askLegalQuestion
} = require("../controllers/legalController");

router.post("/ask", askLegalQuestion);

module.exports = router;
