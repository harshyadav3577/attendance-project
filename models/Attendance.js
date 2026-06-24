const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  roomId: {
    type: String,
    required: true,
  },
  userId: {
    type: String,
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