const express = require("express");
const router = express.Router();
const {
  getCounter,
  incrementCounter,
  decrementCounter,
} = require("../controllers/counterController");

router.get("/", getCounter);
router.post("/increment", incrementCounter);
router.post("/decrement", decrementCounter);

module.exports = router;
