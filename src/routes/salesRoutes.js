const express = require("express");
const router = express.Router();

const salesController = require("../controllers/salesController");

// GET /sales
router.get("/", salesController.getAllSales);

// GET /sales/:id
router.get("/:id", salesController.getSaleById);

// POST /sales
router.post("/", salesController.createSale);

// PUT /sales/:id
router.put("/:id", salesController.updateSale);

// DELETE /sales/:id
router.delete("/:id", salesController.deleteSale);

module.exports = router;