const Project = require("../models/ProjectModel");

// Add new project
const addProject = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Multer will provide the file here
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    if (!name || !description || !imagePath) {
      return res.status(400).json({ message: "Please provide all fields" });
    }

    const project = await Project.create({ name, description, image: imagePath });
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all projects
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({});
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addProject, getProjects };
