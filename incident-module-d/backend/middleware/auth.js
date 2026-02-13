const User = require("../models/User");

const authMiddleware = async (req, res, next) => {
  try {
    // ALWAYS attach a mock user (the test user from seeder)
    let user = await User.findOne({ email: "test@test.com" });
    
    if (!user) {
      // Fallback to any user if test@test.com doesn't exist
      user = await User.findOne({});
    }

    if (!user) {
      return res.status(500).json({ error: "No users found in database. Please seed first." });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Auth bypass error:", error);
    res.status(500).json({ error: "Authentication bypass failed" });
  }
};

module.exports = authMiddleware;
