import { useState } from "react";
import { sendQuestion } from "../services/api";
import ReactMarkdown from "react-markdown";

const ChatBox = ({ onNewMessage }) => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ── Main Function ──────────────────────────────────
  // Called when user clicks "Ask" button or presses Enter
  const handleAsk = async () => {
    // Don't send if input is empty
    if (!question.trim()) return;

    // Reset states before new request
    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const result = await sendQuestion(question);

      setAnswer(result.data.answer);
      setQuestion("");

      if (onNewMessage) onNewMessage();
    } catch (err) {
      setError("Failed to get response from backend.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAsk();
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 w-full">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
        Ask Anything
      </h2>

      <div className="flex gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your question here..."
          className="flex-1 border border-gray-300 dark:border-gray-600
                     bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white
                     rounded-xl px-4 py-2 focus:outline-none focus:ring-2
                     focus:ring-blue-500"
        />

        {/* Ask Button */}
        <button
          onClick={handleAsk}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300
                     text-white font-semibold px-5 py-2 rounded-xl
                     transition-colors duration-200"
        >
          {/* Change button text based on loading state */}
          {loading ? "⏳ Asking..." : "Ask"}
        </button>
      </div>

      {error && <p className="mt-3 text-red-500 text-sm">{error}</p>}

      {answer && (
        <div
          className="mt-4 bg-blue-50 dark:bg-gray-700 border border-blue-200
                        dark:border-gray-600 rounded-xl p-4"
        >
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-1">
            AI Answer:
          </p>
          <div className="text-gray-700 dark:text-gray-200">
            <ReactMarkdown>{answer}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBox;
