const express = require("express");
const auth = require("../middleware/auth");
const Runbook = require("../models/Runbook");
const upload = require("../utils/upload");
const router = express.Router();

// @route    GET api/runbooks
router.get("/", auth, async (req, res) => {
  try {
    const { incidentType, isActive, page = 1, limit = 50 } = req.query;

    const query = { owner: req.user._id };
    if (incidentType) query.incidentType = incidentType;
    if (isActive !== undefined) query.isActive = isActive === "true";

    const runbooks = await Runbook.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Runbook.countDocuments(query);

    res.json({
      runbooks,
      pagination: { page: parseInt(page), total },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @route    POST api/runbooks
router.post("/", [auth, upload.single("attachment")], async (req, res) => {
  try {
    const runbookData = {
      ...req.body,
      owner: req.user._id,
      steps: JSON.parse(req.body.steps || "[]"),
    };

    if (req.file) {
      runbookData.attachment = `/uploads/${req.file.filename}`;
    }

    const runbook = new Runbook(runbookData);
    await runbook.save();

    res.status(201).json(runbook);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
