import mongoose from "mongoose";

const resetPasswordSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    required: true,
    ref: "User",
  },
  token: {
    type: String,
    required: true,
    unique: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },

  isUsed: {
    type: Boolean,
    default: false,
  },
});
resetPasswordSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model("ResetPassword", resetPasswordSchema);
