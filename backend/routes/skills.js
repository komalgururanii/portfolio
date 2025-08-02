const express = require("express");
const Skill = require("../models/Skill");

const router = express.Router();

// @route   GET /api/skills
// @desc    Get all skills
// @access  Public
router.get("/", async (req, res) => {
  try {
    const { category, limit, page = 1 } = req.query;
    const query = {};

    if (category) query.category = category;

    const options = {
      sort: { order: 1, createdAt: -1 },
      limit: limit ? parseInt(limit) : 0,
      skip: (parseInt(page) - 1) * (limit ? parseInt(limit) : 0),
    };

    const skills = await Skill.find(query, null, options);
    const total = await Skill.countDocuments(query);

    res.json({
      skills,
      total,
      page: parseInt(page),
      pages: limit ? Math.ceil(total / parseInt(limit)) : 1,
    });
  } catch (error) {
    console.error("Get skills error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
