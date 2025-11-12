
import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  userMessage: { type: String, required: true },
  botResponse: { type: String, required: true },
  riskLevel: { type: String, enum: ["low", "moderate", "high"], default: "low" },
}, { timestamps: true });

const ChatLog = mongoose.model("ChatLog", chatSchema);
export default ChatLog; // ✅ default export
