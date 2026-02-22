import { Study } from "../models/study.model.js";
import {asyncHandler} from "../utils/asyncHandler.js";

export const createSession = asyncHandler(async (req, res) => {
  const { user, subject, duration, note, isActive } = req.body;

  if (!user || !subject || !duration) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const session = await Study.create({
    user,
    subject,
    duration,
    note,
    isActive
  });

  res.status(201).json(session);
});

export const getTodaySessions = asyncHandler(async (req, res) => {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const sessions = await Study.find({
    date: { $gte: startOfDay }
  }).populate("user");

  res.status(200).json(sessions);
});

export const getActiveSessions = asyncHandler(async (req, res) => {
  const sessions = await Study.find({ isActive: true }).populate("user");
  res.status(200).json(sessions);
});


export const getLeaderboard = asyncHandler(async (req, res) => {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const leaderboard = await Study.aggregate([
    {
      $match: {
        date: { $gte: startOfDay }
      }
    },
    {
      $group: {
        _id: "$user",
        totalMinutes: { $sum: "$duration" }
      }
    },
    {
      $sort: { totalMinutes: -1 }
    },
    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "user"
      }
    },
    {
      $unwind: "$user"
    },
    {
      $project: {
        _id: 0,
        name: "$user.name",
        totalMinutes: 1
      }
    }
  ]);

  res.status(200).json(leaderboard);
});

export const startSession = asyncHandler(async (req, res) => {
  const { user, subject } = req.body;

  const session = await Study.create({
    user,
    subject,
    duration: 0,
    isActive: true,
    startTime: new Date()
  });

  res.status(201).json(session);
});
export const stopSession = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const session = await Study.findById(id);

  if (!session) {
    return res.status(404).json({ message: "Session not found" });
  }

  if (!session.isActive) {
    return res.status(400).json({ message: "Session already stopped" });
  }

  if (!session.startTime) {
    session.duration = 0;
  } else {
    const now = new Date();
    const diff = now - session.startTime;

    const duration = Math.floor(diff / 60000);

    session.duration = isNaN(duration) ? 0 : duration;
  }

  session.isActive = false;
  session.startTime = null;

  await session.save();

  res.status(200).json(session);
});

export const deleteSession = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const deletedSession = await Study.findByIdAndDelete(id);

  if (!deletedSession) {
    return res.status(404).json({ message: "Session not found" });
  }

  res.status(200).json({ message: "Session deleted successfully" });
});

export const getSessionsByDate = asyncHandler(async (req, res) => {
  const { date } = req.query;

  if (!date) {
    return res.status(400).json({ message: "Date is required" });
  }

  const selectedDate = new Date(date);
  const startOfDay = new Date(selectedDate);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(selectedDate);
  endOfDay.setHours(23, 59, 59, 999);

  const sessions = await Study.find({
    date: { $gte: startOfDay, $lte: endOfDay }
  }).populate("user");

  res.status(200).json(sessions);
});