const mongoose = require("mongoose");

const runbookStepSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  actionType: {
    type: String,
    enum: ["MANUAL", "AUTO", "SCRIPT"],
    required: true,
  },
  script: String,
  expectedOutcome: { type: String, required: true },
  rollback: String,
  durationEstimate: { type: Number, default: 5 }, // minutes
  order: { type: Number, required: true },
});

const runbookSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    incidentType: { type: String, required: true },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    version: { type: Number, default: 1 },
    isActive: { type: Boolean, default: true },
    steps: [runbookStepSchema],
    attachment: String,
    successRate: { type: Number, default: 0, min: 0, max: 100 },
    usageCount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

// Index for fast lookup
runbookSchema.index({ incidentType: 1, isActive: 1 });
runbookSchema.index({ name: "text", description: "text" });

module.exports = mongoose.model("Runbook", runbookSchema);
