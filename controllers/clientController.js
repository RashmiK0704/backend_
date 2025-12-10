const Client = require("../models/ClientModel");

// Add new client
const addClient = async (req, res) => {
  try {
    const { name, designation, description } = req.body;

    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    if (!name || !designation || !description || !imagePath) {
      return res.status(400).json({ message: "Please provide all fields" });
    }

    const client = await Client.create({
      name,
      designation,
      description,
      image: imagePath,
    });

    res.status(201).json(client);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all clients
const getClients = async (req, res) => {
  try {
    const clients = await Client.find({});
    res.status(200).json(clients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addClient, getClients };
