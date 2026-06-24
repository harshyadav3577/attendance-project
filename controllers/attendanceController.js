const Attendance = require("../models/Attendance");

/**
 * POST /api/v1/rooms/:roomId/join
 */
exports.joinRoom = async (req, res) => {
  try {
    const { roomId } = req.params;
    const { userId } = req.body;

    if (!roomId || !userId) {
      return res.status(400).json({
        message: "roomId and userId are required",
      });
    }

    const attendance = await Attendance.create({
      roomId,
      userId,
      joinTime: new Date(),
    });

    res.status(201).json({
      message: "User joined room successfully",
      attendance,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/**
 * POST /api/v1/rooms/:roomId/leave
 */
exports.leaveRoom = async (req, res) => {
  try {
    const { roomId } = req.params;
    const { userId } = req.body;

    const session = await Attendance.findOne({
      roomId,
      userId,
      leaveTime: null,
    });

    if (!session) {
      return res.status(404).json({
        message: "Active session not found",
      });
    }

    const leaveTime = new Date();

    const totalDuration = Math.floor(
      (leaveTime - session.joinTime) / 1000
    );

    session.leaveTime = leaveTime;
    session.totalDuration = totalDuration;

    await session.save();

    res.status(200).json({
      message: "User left room successfully",
      totalDuration,
      session,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/**
 * GET /api/v1/rooms/:roomId/attendance
 */
exports.getAttendance = async (req, res) => {
  try {
    const role = req.headers.role;

    if (role !== "Trainer") {
      return res.status(403).json({
        message: "Access denied. Trainer role required.",
      });
    }

    const { roomId } = req.params;

    const attendanceList = await Attendance.find({
      roomId,
    });

    res.status(200).json({
      totalRecords: attendanceList.length,
      attendanceList,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};