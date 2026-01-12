const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  message: { type: String, required: true },
  scheduledAt: { type: Date, required: true },
  status: { type: String, default: "PENDING" }
});

module.exports = mongoose.model("ScheduledMessage", schema);
