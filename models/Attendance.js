const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  roomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Room",
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  joinTime: {
    type: Date,
    required: true,
  },
  leaveTime: {
    type: Date,
    default: null,
  },
  totalDuration: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model(
  "Attendance",
  attendanceSchema
);