const express = require("express");
const router = express.Router();

const Agent = require("../models/Agent");
const User = require("../models/User");
const Account = require("../models/UserAccount");
const PolicyCategory = require("../models/PolicyCategory");
const PolicyCarrier = require("../models/PolicyCarrier");
const Policy = require("../models/Policy");

// GET /api/agents
router.get("/agents", async (req, res) => {
  res.json(await Agent.find());
});

// GET /api/users
router.get("/users", async (req, res) => {
  res.json(await User.find().populate("accountId"));
});

// GET /api/accounts
router.get("/accounts", async (req, res) => {
  res.json(await Account.find().populate("userId agentId"));
});

// GET /api/categories
router.get("/categories", async (req, res) => {
  res.json(await PolicyCategory.find());
});

// GET /api/carriers
router.get("/carriers", async (req, res) => {
  res.json(await PolicyCarrier.find());
});

// GET /api/policies
router.get("/policies", async (req, res) => {
  res.json(
    await Policy.find()
      .populate("userId")
      .populate("categoryId")
      .populate("carrierId")
  );
});

module.exports = router;
