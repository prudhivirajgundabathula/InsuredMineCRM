const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    firstName: String,
    dob: Date,
    address: String,
    phone: String,
    state: String,
    zip: String,
    email: { type: String, unique: true },
    gender: String,
    userType: String,
    accountId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserAccount"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
