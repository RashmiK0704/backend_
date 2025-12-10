const Contact = require("../models/ContactModel");

// Add new contact form submission
const addContact = async (req, res) => {
  try {
    const { fullname, email, mobile, city } = req.body;

    if (!fullname || !email || !mobile || !city) {
      return res.status(400).json({ message: "Please provide all fields" });
    }

    const contact = await Contact.create({ fullname, email, mobile, city });
    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all contact form submissions
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find({});
    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addContact, getContacts };
