const express = require("express");
const { body, validationResult } = require("express-validator");
const nodemailer = require("nodemailer");
const Contact = require("../models/Contact");
// Removed auth middleware - not needed for portfolio

const router = express.Router();

// Email transporter configuration
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

// @route   POST /api/contact
// @desc    Submit contact form
// @access  Public
router.post(
  "/",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("message")
      .trim()
      .isLength({ min: 10 })
      .withMessage("Message must be at least 10 characters"),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, email, subject, message } = req.body;

      // Save to database
      const contact = new Contact({ name, email, subject, message });
      await contact.save();

      // Send email notification (optional)
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        try {
          const transporter = createTransporter();

          const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            subject: `Portfolio Contact: ${subject || "New Message"}`,
            html: `
            <h3>New Contact Form Submission</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject || "N/A"}</p>
            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, "<br>")}</p>
            <hr>
            <p><em>Sent from your portfolio website</em></p>
          `,
          };

          await transporter.sendMail(mailOptions);
        } catch (emailError) {
          console.error("Email sending error:", emailError);
          // Continue even if email fails
        }
      }

      res.status(201).json({
        message: "Message sent successfully! I'll get back to you soon.",
        contact: {
          id: contact._id,
          name: contact.name,
          email: contact.email,
        },
      });
    } catch (error) {
      console.error("Contact form error:", error);
      res
        .status(500)
        .json({ message: "Server error. Please try again later." });
    }
  }
);

// Admin routes removed - portfolio only needs contact form submission

module.exports = router;
