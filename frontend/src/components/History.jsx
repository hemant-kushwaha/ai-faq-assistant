import { useState, useEffect } from "react";
import { getHistory } from "../services/api";
import ReactMarkdown from "react-markdown";

const History = ({ refresh }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchHistory = async () => {
    try {
      setLoading(true);

      const result = await getHistory();
      setHistory(result.data);
    } catch (err) {
      console.error("Failed to fetch history:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [refresh]);

  const filtered = history.filter(
    (chat) =>
      chat.question.toLowerCase().includes(search.toLowerCase()) ||
      chat.answer.toLowerCase().includes(search.toLowerCase()),
  );

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 w-full">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
        Conversation History
      </h2>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="🔍 Search conversations..."
        className="w-full border border-gray-300 dark:border-gray-600
                   bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white
                   rounded-xl px-4 py-2 mb-4 focus:outline-none focus:ring-2
                   focus:ring-blue-500"
      />

      {loading && (
        <p className="text-gray-500 dark:text-gray-400 text-center py-4">
          Loading history...
        </p>
      )}

      {!loading && filtered.length === 0 && (
        <p className="text-gray-400 dark:text-gray-500 text-center py-4">
          No conversations found.
        </p>
      )}

      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
        {filtered.map((chat) => (
          <div
            key={chat._id}
            className="border border-gray-200 dark:border-gray-700
                       rounded-xl p-4 hover:shadow-md transition-shadow"
          >
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              You:
            </p>
            <p className="text-gray-800 dark:text-gray-100 mb-2">
              {chat.question}
            </p>

            <p className="text-sm font-semibold text-green-600 dark:text-green-400">
              AI:
            </p>
            <div className="text-gray-600 dark:text-gray-300 text-sm">
              <ReactMarkdown>{chat.answer}</ReactMarkdown>
            </div>

            <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
              {formatDate(chat.createdAt)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
