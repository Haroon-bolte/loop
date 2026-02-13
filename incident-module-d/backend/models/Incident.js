const mongoose = require("mongoose");

const timelineEntrySchema = new mongoose.Schema({
  event: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  metadata: mongoose.Schema.Types.Mixed,
});

const incidentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, maxlength: 200 },
    description: { type: String, required: true },
    severity: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"],
      default: "MEDIUM",
    },
    status: {
      type: String,
      enum: ["OPEN", "INVESTIGATING", "RESOLVED", "CLOSED"],
      default: "OPEN",
    },
    priority: { type: Number, min: 1, max: 5, default: 3 },
    service: { type: String, required: true },
    environment: {
      type: String,
      enum: ["prod", "staging", "dev"],
      default: "prod",
    },
    assignee: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    runbook: { type: mongoose.Schema.Types.ObjectId, ref: "Runbook" },
    timeline: [timelineEntrySchema],
    metrics: {
      mttr: Number,
      stepsExecuted: { type: Number, default: 0 },
      autoResolved: { type: Boolean, default: false },
    },
  },
  {
    timestamps: true,
  },
);

// Indexes for Performance
incidentSchema.index({ status: 1, createdAt: -1 });
incidentSchema.index({ severity: 1, status: 1 });
incidentSchema.index({ service: 1, environment: 1 });

module.exports = mongoose.model("Incident", incidentSchema);
