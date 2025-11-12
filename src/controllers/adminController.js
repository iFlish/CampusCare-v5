import User from "../models/User.js";
import Chatlog from "../models/Chatlog.js";

export const getAdminStats = async (req, res) => {
  try {
    // Get today's date for daily user count
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // 1️⃣ Number of users registered today
    const userCount = await User.countDocuments({ createdAt: { $gte: today } });

    // 2️⃣ Total number of chats in DB
    const totalChats = await Chatlog.countDocuments();

    // 3️⃣ Average chatbot response time (if stored)
    const avgResponse = await Chatlog.aggregate([
      { $group: { _id: null, avgResponseTime: { $avg: "$responseTime" } } },
    ]);
    const avgResponseTime = avgResponse[0]?.avgResponseTime || 0;

    // 4️⃣ High-risk user list (show top 5)
    const highRiskChats = await Chatlog.find({ riskLevel: "High" })
      .sort({ timestamp: -1 })
      .limit(5)
      .populate("userId", "email");

    const highRiskUsers = highRiskChats.map(
      (chat) => chat.userId?.email || "Anonymous User"
    );

    res.status(200).json({
      userCount,
      totalChats,
      avgResponseTime,
      highRiskUsers,
    });
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    res.status(500).json({ message: "Failed to fetch admin stats" });
  }
};
