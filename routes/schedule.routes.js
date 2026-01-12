const express = require("express");
const router = express.Router();
const ScheduledMessage = require("../models/ScheduledMessage");

router.post("/schedule", async (req, res) => {
  try {
    const { message, day, time } = req.body;

    if (!message || !day || !time) {
      return res.status(400).json({
        error: "message, day, and time are required"
      });
    }

    // Combine day + time → Date
    const scheduledAt = new Date(`${day} ${time}`);

    if (isNaN(scheduledAt.getTime())) {
      return res.status(400).json({ error: "Invalid date or time format" });
    }

    const job = await ScheduledMessage.create({
      message,
      scheduledAt
    });

    res.status(201).json({
      message: "Message scheduled successfully",
      data: job
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
