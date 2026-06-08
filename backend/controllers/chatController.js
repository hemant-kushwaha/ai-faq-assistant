import Chat from "../models/Chat.js";
import askGemini from "../services/geminiService.js";

export const askQuestion = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question || question.trim() === "") {
      return res.status(400).json({
        error: "Empty que not allowed",
      });
    }

    const answer = await askGemini(question);
    const chat = await Chat.create({ question, answer });

    res.status(201).json({
      success: true,
      data: chat,
    });
  } catch (error) {
    console.error("Error in Ques Asking:", error.message);
    res.status(500).json({
      error: "Something went wrong",
    });
  }
};

export const getHistory = async (req, res) => {
  try {
    const chats = await Chat.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: chats,
    });
  } catch (error) {
    console.error("Error in getting history:", error.message);
    res.status(500).json({
      error: "Failed to fetch history",
    });
  }
};
