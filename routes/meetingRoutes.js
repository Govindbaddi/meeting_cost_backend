const express = require("express");

const router = express.Router();

const {
  createMeeting,
  getMeetings,
} = require("../controllers/meetingController");

router.post("/create", createMeeting);

router.get("/fetch", getMeetings);

module.exports = router;