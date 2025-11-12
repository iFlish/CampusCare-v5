import { queryGemini } from "../config/geminiClient.js";
import { getRelevantContext } from "../utils/datasetRetrieval.js";
import { evaluateRisk } from "../utils/riskEvaluator.js";
import ChatLog from "../models/Chatlog.js";
export const chatWithBot = async (req, res) => {
  try {
    const { userId, message } = req.body;

    const context = await getRelevantContext(message);
    const responseText = await queryGemini(message, context);
    const riskLevel = evaluateRisk(responseText);

    
    await ChatLog.create({
      userId,
      userMessage: message,
      botResponse: responseText,
      riskLevel
    });

    res.json({
      message: responseText,
      riskLevel,
      flagged: riskLevel === "high"
    });
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
};
