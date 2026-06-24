
const Attendance = require("../models/Attendance");
const User = require("../models/User");
const Room = require("../models/Room");

// POST /api/v1/rooms/:roomId/join
exports.joinRoom = async (req, res) => {
  try {
    const { roomId } = req.params;
    const { userId } = req.body;

    if (!roomId || !userId) {
      return res.status(400).json({
        success: false,
        message: "roomId and userId are required",
      });
    }

    const room = await Room.findById(roomId);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const existingSession = await Attendance.findOne({
      roomId,
      userId,
      leaveTime: null,
    });

    if (existingSession) {
      return res.status(400).json({
        success: false,
        message: "User already joined this room",
      });
    }

    const attendance = await Attendance.create({
      roomId,
      userId,
      joinTime: new Date(),
      leaveTime: null,
      totalDuration: 0,
    });

    return res.status(201).json({
      success: true,
      message: "User joined room successfully",
      attendance,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// POST /api/v1/rooms/:roomId/leave
exports.leaveRoom = async (req, res) => {
  try {
    const { roomId } = req.params;
    const { userId } = req.body;

    if (!roomId || !userId) {
      return res.status(400).json({
        success: false,
        message: "roomId and userId are required",
      });
    }

    const room = await Room.findById(roomId);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const session = await Attendance.findOne({
      roomId,
      userId,
      leaveTime: null,
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Active session not found",
      });
    }

    const leaveTime = new Date();

    const totalDuration = Math.floor(
      (leaveTime.getTime() - session.joinTime.getTime()) / 1000
    );

    session.leaveTime = leaveTime;
    session.totalDuration = totalDuration;

    await session.save();

    return res.status(200).json({
      success: true,
      message: "User left room successfully",
      totalDuration,
      session,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET /api/v1/rooms/:roomId/attendance
exports.getAttendanceRoster = async (req, res) => {
  try {
    const { roomId } = req.params;

    const role = req.headers.role;

    if (role !== "Trainer") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Trainer role required.",
      });
    }

    const room = await Room.findById(roomId);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    const attendanceList = await Attendance.find({
      roomId,
    }).populate("userId", "name email");

    return res.status(200).json({
      success: true,
      totalRecords: attendanceList.length,
      attendanceList,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

