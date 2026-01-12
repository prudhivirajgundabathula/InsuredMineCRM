const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Policy = require("../models/Policy");

/**
 * ======================================================
 * Search API – Find policy info using USERNAME
 * ======================================================
 * GET /api/policy/search?username=John
 */
router.get("/policy/search", async (req, res) => {
  try {
    const { username } = req.query;

    if (!username) {
      return res
        .status(400)
        .json({ error: "username query parameter is required" });
    }

    // Case-insensitive search by firstName (USERNAME)
    const user = await User.findOne({
      firstName: { $regex: `^${username}$`, $options: "i" }
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const policies = await Policy.find({ userId: user._id })
      .populate("categoryId", "category_name")
      .populate("carrierId", "company_name");

    return res.status(200).json({
      user: {
        id: user._id,
        name: user.firstName,
        email: user.email
      },
      totalPolicies: policies.length,
      policies
    });
  } catch (err) {
    console.error("Policy Search Error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

/**
 * ======================================================
 * Aggregation API – Aggregated policy count by user
 * ======================================================
 * GET /api/policy/aggregate
 */
router.get("/policy/aggregate", async (req, res) => {
  try {
    const data = await Policy.aggregate([
      {
        $group: {
          _id: "$userId",
          totalPolicies: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },
      {
        $project: {
          _id: 0,
          userId: "$user._id",
          name: "$user.firstName",
          email: "$user.email",
          totalPolicies: 1
        }
      }
    ]);

    return res.status(200).json(data);
  } catch (err) {
    console.error("Policy Aggregation Error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
