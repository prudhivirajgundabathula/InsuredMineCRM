const mongoose = require("mongoose");

const UserAccountSchema = new mongoose.Schema(
  {
    accountName: {
      type: String,
      required: true
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    agentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Agent",
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("UserAccount", UserAccountSchema);
