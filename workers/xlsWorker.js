const { workerData, parentPort } = require("worker_threads");
const XLSX = require("xlsx");
const fs = require("fs");

const connectDB = require("../database");

const Agent = require("../models/Agent");
const User = require("../models/User");
const UserAccount = require("../models/UserAccount");
const Policy = require("../models/Policy");
const PolicyCategory = require("../models/PolicyCategory");
const PolicyCarrier = require("../models/PolicyCarrier");

(async () => {
  try {
    await connectDB();

    // Read XLS / CSV
    const workbook = XLSX.readFile(workerData.filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet);

    for (const row of rows) {
      // Agent
      const agent = await Agent.findOneAndUpdate(
        { agentName: row.agent_name },
        {},
        { upsert: true, new: true }
      );

      //  User
      const user = await User.findOneAndUpdate(
        { email: row.email },
        {
          firstName: row.firstname,
          dob: row.dob,
          address: row.address,
          phone: row.phone,
          state: row.state,
          zip: row.zip,
          gender: row.gender,
          userType: row.userType
        },
        { upsert: true, new: true }
      );

      //  User Account
      const account = await UserAccount.findOneAndUpdate(
        { accountName: row.account_name },
        {
          userId: user._id,
          agentId: agent._id
        },
        { upsert: true, new: true }
      );

      // Link user → account
      user.accountId = account._id;
      await user.save();

      //  Policy Category (LOB)
      const category = await PolicyCategory.findOneAndUpdate(
        { category_name: row.category_name },
        {},
        { upsert: true, new: true }
      );

      //  Policy Carrier
      const carrier = await PolicyCarrier.findOneAndUpdate(
        { company_name: row.company_name },
        {},
        { upsert: true, new: true }
      );

      //  Policy
      await Policy.findOneAndUpdate(
        {
          policyNumber: row.policy_number,
          carrierId: carrier._id
        },
        {
          policyNumber: row.policy_number,
          startDate: row.policy_start_date,
          endDate: row.policy_end_date,
          userId: user._id,
          categoryId: category._id,
          carrierId: carrier._id
        },
        { upsert: true }
      );
    }

    // Cleanup uploaded file
    fs.unlinkSync(workerData.filePath);

    parentPort.postMessage("DONE");
  } catch (err) {
    parentPort.postMessage({ error: err.message });
  }
})();
