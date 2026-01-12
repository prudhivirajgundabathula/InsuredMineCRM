require("dotenv").config();
const express = require("express");

const app = express();

app.use(express.json());

// ---------- ROUTES ----------
app.use("/api", require("./routes/upload.routes"));
app.use("/api", require("./routes/policy.routes"));
app.use("/api", require("./routes/schedule.routes"));

app.use("/api", require("./routes/verify.routes"));


module.exports = app;
