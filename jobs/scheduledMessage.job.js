const ScheduledMessage = require("../models/ScheduledMessage");

setInterval(async () => {
  const now = new Date();

  const messages = await ScheduledMessage.find({
    scheduledAt: { $lte: now },
    status: "PENDING"
  });

  for (const msg of messages) {
    console.log("Executing:", msg.message);
    msg.status = "EXECUTED";
    await msg.save();
  }
}, 60000);
