import mongoose from "mongoose";

const study = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    subject: {
      type: String,
      required: true
    },
    duration: {
      type: Number,
      required: true
    },
    note: String,
    isActive: {
      type: Boolean,
      default: false
    },
        startTime: {
      type: Date
    },
    date: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

export const Study = mongoose.model(
  "Study",
  study
);