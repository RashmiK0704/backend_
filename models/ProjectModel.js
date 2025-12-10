const mongoose = require("mongoose");

const projectSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String, // Store image URL or path
      required: true,
    },
  },
  {
    timestamps: true, // createdAt & updatedAt
  }
);

const Project = mongoose.model("Project", projectSchema);

module.exports = Project;
