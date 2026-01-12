const mongoose = require("mongoose");

const policySchema = new mongoose.Schema(
  {
    policyNumber: { type: String, required: true },

    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PolicyCategory",
      required: true
    },

    carrierId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PolicyCarrier",
      required: true
    },

    status: {
      type: String,
      enum: ["ACTIVE", "EXPIRED", "CANCELLED"],
      default: "ACTIVE"
    }
  },
  { timestamps: true }
);

// Policy uniqueness per carrier
policySchema.index({ policyNumber: 1, carrierId: 1 }, { unique: true });

module.exports = mongoose.model("Policy", policySchema);
