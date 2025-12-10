const express = require("express");
const router = express.Router();
const { addContact, getContacts } = require("../controllers/contactController");

// Routes
router.post("/add", addContact); // Submit contact form
router.get("/all", getContacts); // Get all contact submissions

module.exports = router;
