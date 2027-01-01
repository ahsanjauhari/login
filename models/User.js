import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  identifier: { type: String, required: true, unique: true, trim: true },
  passwordHash: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  lastLoginAt: { type: Date },
});

export default mongoose.models.User || mongoose.model("User", UserSchema);
