import axios from "axios";

const API_BASE = "http://localhost:5000/api";

export const sendQuestion = async (question) => {
  try {
    const response = await axios.post(`${API_BASE}/chat`, { question });
    return response.data;
  } catch (error) {
    console.error("Error in sending question:", error.message);
    throw error;
  }
};

export const getHistory = async () => {
  try {
    const response = await axios.get(`${API_BASE}/chat/history`);
    return response.data;
  } catch (error) {
    console.error("Error in getting history:", error.message);
    throw error;
  }
};
