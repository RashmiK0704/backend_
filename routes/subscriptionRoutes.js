const express = require("express");
const router = express.Router();
const { addSubscription, getSubscriptions } = require("../controllers/subscriptionController");

router.post("/add", addSubscription); // Add email
router.get("/all", getSubscriptions); // Get all subscribers

module.exports = router;
