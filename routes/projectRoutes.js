const express = require("express");
const { addProject, getProjects } = require("../controllers/projectController");
const upload = require("../middleware/multer");

const router = express.Router();

router.post("/add", upload.single("image"), addProject);
router.get("/all", getProjects);

module.exports = router;
