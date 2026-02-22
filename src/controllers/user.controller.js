import { User } from "../models/user.model.js";
import {asyncHandler} from "../utils/asyncHandler.js";

export const createOrGetUser = asyncHandler(async (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }

  let user = await User.findOne({ name: name.toLowerCase() });

  if (!user) {
    user = await User.create({ name });
  }

  res.status(200).json(user);
});

export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find();
  res.status(200).json(users);
});