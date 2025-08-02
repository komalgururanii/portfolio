const express = require("express");
const { body, validationResult } = require("express-validator");
const Project = require("../models/Project");
// Removed auth middleware - not needed for portfolio

const router = express.Router();

// @route   GET /api/projects
// @desc    Get all projects
// @access  Public
router.get("/", async (req, res) => {
  try {
    const { category, featured, limit, page = 1 } = req.query;
    const query = {};

    if (category) query.category = category;
    if (featured === "true") query.featured = true;

    const options = {
      sort: { order: 1, createdAt: -1 },
      limit: limit ? parseInt(limit) : 0,
      skip: (parseInt(page) - 1) * (limit ? parseInt(limit) : 0),
    };

    const projects = await Project.find(query, null, options);
    const total = await Project.countDocuments(query);

    res.json({
      projects,
      total,
      page: parseInt(page),
      pages: limit ? Math.ceil(total / parseInt(limit)) : 1,
    });
  } catch (error) {
    console.error("Get projects error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/projects/:id
// @desc    Get single project
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json(project);
  } catch (error) {
    console.error("Get project error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Admin routes removed - portfolio only needs public project viewing

module.exports = router;
