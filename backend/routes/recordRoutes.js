const express = require("express");
const router = express.Router();
const Record = require("../models/Record");

// 🔍 SEARCH
router.get("/search", async (req, res) => {
  try {
    const { reservationId, riderId } = req.query;

    if (!reservationId || !riderId) {
      return res.status(400).json({ message: "Invalid input" });
    }

    const record = await Record.findOne({ reservationId, riderId });

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    res.json(record);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ✏️ UPDATE
router.put("/update", async (req, res) => {
  try {
    const { reservationId, riderId, dockLocation, duration } = req.body;

    const record = await Record.findOne({ reservationId, riderId });

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    // BUSINESS RULE
    if (record.status === "closed") {
      return res.status(400).json({ message: "Update not allowed" });
    }

    record.dockLocation = dockLocation;
    record.duration = duration;

    await record.save();

    res.json({ message: "Update successful", record });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;