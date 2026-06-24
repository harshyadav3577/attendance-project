const express = require("express");

const router = express.Router();

const attendanceController = require(
  "../controllers/attendanceController"
);

router.post(
  "/api/v1/rooms/:roomId/join",
  attendanceController.joinRoom
);

router.post(
  "/api/v1/rooms/:roomId/leave",
  attendanceController.leaveRoom
);

router.get(
  "/api/v1/rooms/:roomId/attendance",
  attendanceController.getAttendanceRoster
);

module.exports = router;
