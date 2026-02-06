const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");


router.post("/", async (req, res) => {
  try {
    const transaction = new Transaction(req.body);
    await transaction.save();
    res.json(transaction);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all transactions
router.get("/", async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ createdAt: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    const hoursPassed =
      (Date.now() - transaction.createdAt) / (1000 * 60 * 60);

    if (hoursPassed > 12) {
      return res.status(403).json({
        message: "Editing not allowed after 12 hours",
      });
    }

    const updated = await Transaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
