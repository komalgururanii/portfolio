const express = require("express");
const { body, validationResult } = require("express-validator");
const Testimonial = require("../models/Testimonial");
// Removed auth middleware - not needed for portfolio

const router = express.Router();

// @route   GET /api/testimonials
// @desc    Get all approved testimonials
// @access  Public
router.get("/", async (req, res) => {
  try {
    const { featured, limit, page = 1 } = req.query;
    const query = { approved: true };

    if (featured === "true") query.featured = true;

    const options = {
      sort: { order: 1, createdAt: -1 },
      limit: limit ? parseInt(limit) : 0,
      skip: (parseInt(page) - 1) * (limit ? parseInt(limit) : 0),
    };

    const testimonials = await Testimonial.find(query, null, options);
    const total = await Testimonial.countDocuments(query);

    res.json({
      testimonials,
      total,
      page: parseInt(page),
      pages: limit ? Math.ceil(total / parseInt(limit)) : 1,
    });
  } catch (error) {
    console.error("Get testimonials error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   POST /api/testimonials
// @desc    Submit a testimonial
// @access  Public
router.post(
  "/",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("message").trim().notEmpty().withMessage("Message is required"),
    body("company").optional().trim(),
    body("position").optional().trim(),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const testimonial = new Testimonial({
        ...req.body,
        approved: false, // Requires manual approval
      });

      await testimonial.save();

      res.status(201).json({
        message:
          "Testimonial submitted successfully. It will be reviewed before being published.",
        testimonial: {
          id: testimonial._id,
          name: testimonial.name,
          message: testimonial.message,
        },
      });
    } catch (error) {
      console.error("Submit testimonial error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// Admin routes removed - portfolio only needs public testimonial viewing and submission

module.exports = router;
