const express = require("express");
const { Worker } = require("worker_threads");
const multer = require("multer");
const path = require("path");

const router = express.Router();

const upload = multer({
  dest: path.join(__dirname, "../uploads"),
  fileFilter: (req, file, cb) => {
    if (!file.originalname.match(/\.(xls|xlsx|csv)$/)) {
      return cb(new Error("Only XLS/XLSX/CSV files allowed"));
    }
    cb(null, true);
  }
});

router.post("/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "File is required" });
  }

  const worker = new Worker(
    path.join(__dirname, "../workers/xlsWorker.js"),
    {
      workerData: {
        filePath: req.file.path
      }
    }
  );

  worker.on("message", msg => {
    if (msg?.error) {
      return res.status(500).json(msg);
    }
    res.json({ message: "File uploaded and processed successfully" });
  });

  worker.on("error", err => {
    res.status(500).json({ error: err.message });
  });
});

module.exports = router;
