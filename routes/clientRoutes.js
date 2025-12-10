const express = require("express");
const router = express.Router();
const { addClient, getClients } = require("../controllers/clientController");
const upload = require("../middleware/multer");
// Routes
router.post("/add", upload.single("image"), addClient);
router.get("/all", getClients); // Get all clients

module.exports = router;
