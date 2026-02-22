import { Router } from "express";
import {
  createSession,
  getTodaySessions,
  getActiveSessions,
    getLeaderboard,
    stopSession,
    deleteSession,
    getSessionsByDate,
    startSession
} from "../controllers/study.controller.js";

const router = Router();

router.post("/", createSession);
router.get("/today", getTodaySessions);
router.get("/active", getActiveSessions);
router.get("/leaderboard", getLeaderboard);
router.get("/by-date", getSessionsByDate);
router.post("/start", startSession);
router.put("/stop/:id", stopSession);
router.delete("/:id", deleteSession);


export default router;