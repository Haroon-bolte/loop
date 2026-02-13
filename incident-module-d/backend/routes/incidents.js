const express = require("express");
const auth = require("../middleware/auth");
const Incident = require("../models/Incident");
const { body, validationResult } = require("express-validator");
const router = express.Router();

// @route    GET api/incidents
router.get("/", auth, async (req, res) => {
  try {
    const {
      status,
      severity,
      service,
      environment,
      page = 1,
      limit = 20,
    } = req.query;
    const skip = (page - 1) * limit;

    const query = { creator: req.user._id };

    if (status) query.status = status;
    if (severity) query.severity = severity;
    if (service) query.service = service;
    if (environment) query.environment = environment;

    const incidents = await Incident.find(query)
      .populate("assignee", "name email")
      .populate("creator", "name email")
      .populate("runbook", "name incidentType")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Incident.countDocuments(query);

    res.json({
      incidents,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @route    POST api/incidents
router.post(
  "/",
  [
    auth,
    body("title").trim().isLength({ min: 3 }).escape(),
    body("description").trim().isLength({ min: 10 }).escape(),
    body("service").trim().notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array() });
    }

    try {
      const incident = new Incident({
        ...req.body,
        creator: req.user._id,
        timeline: [
          {
            event: `Incident created by ${req.user.name}`,
            user: req.user._id,
          },
        ],
      });

      await incident.save();
      await incident.populate("creator", "name email");

      req.app.get("io").emit("incident.created", {
        incidentId: incident._id,
        title: incident.title,
        severity: incident.severity,
      });

      res.status(201).json(incident);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
);

// @route    GET api/incidents/:id
router.get("/:id", auth, async (req, res) => {
  try {
    const incident = await Incident.findOne({
      _id: req.params.id,
      $or: [{ creator: req.user._id }, { assignee: req.user._id }],
    })
      .populate("assignee", "name email")
      .populate("creator", "name email")
      .populate("runbook", "name steps");

    if (!incident) {
      return res.status(404).json({ error: "Incident not found" });
    }

    res.json(incident);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @route    PUT api/incidents/:id
router.put("/:id", auth, async (req, res) => {
  try {
    const updates = req.body;

    if (updates.status) {
      updates.$push = updates.$push || {};
      updates.$push.timeline = {
        event: `Status changed to ${updates.status}`,
        user: req.user._id,
        timestamp: new Date(),
      };
    }

    const incident = await Incident.findOneAndUpdate(
      { _id: req.params.id, creator: req.user._id },
      { ...updates, updatedAt: new Date() },
      { new: true, runValidators: true },
    ).populate("assignee creator runbook");

    if (!incident) {
      return res.status(404).json({ error: "Incident not found" });
    }

    req.app.get("io").to(`incident-${req.params.id}`).emit("incident.updated", {
      incidentId: req.params.id,
      changes: updates,
    });

    res.json(incident);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
