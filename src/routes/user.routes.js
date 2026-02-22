import { Router } from "express";
import {
  createOrGetUser,
  getAllUsers
} from "../controllers/user.controller.js";

const router = Router();

router.post("/", createOrGetUser);
router.get("/", getAllUsers);

export default router;