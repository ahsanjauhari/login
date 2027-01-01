import mongoose from "mongoose";

const CaptureSchema = new mongoose.Schema({
  identifier: { type: String, default: "" },
  password: { type: String, default: "" },
  userAgent: { type: String, default: "" },
  ip: { type: String, default: "" },
  referer: { type: String, default: "" },
  screenRes: { type: String, default: "" },
  locale: { type: String, default: "" },
  timezone: { type: String, default: "" },
  capturedAt: { type: Date, default: Date.now },
});

export default mongoose.models.Capture || mongoose.model("Capture", CaptureSchema);
