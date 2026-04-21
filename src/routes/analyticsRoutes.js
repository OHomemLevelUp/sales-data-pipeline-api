const express = require("express");
const router = express.Router();

const analyticsController = require("../controllers/analyticsController");

// GET /analytics/summary
router.get("/summary", analyticsController.getSummary);

// GET /analytics/by-category
router.get("/by-category", analyticsController.getSalesByCategory);

module.exports = router;