const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");
const Incident = require("./models/Incident");
const Runbook = require("./models/Runbook");

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Seeding database...");

    // Clear existing data
    await User.deleteMany({});
    await Incident.deleteMany({});
    await Runbook.deleteMany({});

    // Create test user
    const user = await User.create({
      email: "test@test.com",
      password: "123",
      name: "Incident Admin",
      role: "admin",
    });

    // Create sample runbooks
    const runbooks = await Runbook.insertMany([
      {
        name: "Database Failover",
        description: "Automated failover for PostgreSQL clusters",
        incidentType: "db-down",
        owner: user._id,
        steps: [
          {
            id: "step1",
            title: "Check cluster status",
            actionType: "MANUAL",
            description: "Verify primary node status",
            expectedOutcome: "Primary node down",
            order: 1,
          },
          {
            id: "step2",
            title: "Promote replica",
            actionType: "AUTO",
            script: "pg_ctl promote",
            expectedOutcome: "New primary elected",
            order: 2,
          },
        ],
      },
    ]);

    // Create sample incidents
    await Incident.insertMany([
      {
        title: "Payment Gateway 500s",
        description: "Payment service returning 500 errors for all /charge endpoints",
        severity: "CRITICAL",
        service: "payment-gateway",
        environment: "prod",
        creator: user._id,
        runbook: runbooks[0]._id,
        timeline: [
          { event: "Incident created by Incident Admin", user: user._id },
        ],
      },
    ]);

    console.log("✅ Database seeded with test data!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
};

seed();
