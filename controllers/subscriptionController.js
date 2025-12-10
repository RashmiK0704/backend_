const Subscription = require("../models/SubscriptionModel");

// Add email to newsletter subscription
const addSubscription = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const exists = await Subscription.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Email already subscribed" });
    }

    const subscription = await Subscription.create({ email });
    res.status(201).json(subscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all newsletter subscribers
const getSubscriptions = async (req, res) => {
  try {
    const subscribers = await Subscription.find({});
    res.status(200).json(subscribers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addSubscription, getSubscriptions };
