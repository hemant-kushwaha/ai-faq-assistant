import { useState } from "react";
import ChatBox from "./components/ChatBox";
import History from "./components/History";

const App = () => {
  const [refreshCount, setRefreshCount] = useState(0);

  const [darkMode, setDarkMode] = useState(false);

  const handleNewMessage = () => {
    setRefreshCount((prev) => prev + 1);
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div
        className="min-h-screen bg-gray-100 dark:bg-gray-900 
                      transition-colors duration-300"
      >
        <header
          className="bg-blue-600 dark:bg-gray-800 text-white 
                           py-4 px-6 shadow-md"
        >
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">AI FAQ Assistant</h1>
              <p className="text-blue-100 dark:text-gray-400 text-sm">
                Powered by Google Gemini
              </p>
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="bg-white dark:bg-gray-700 text-blue-600 
                         dark:text-white px-4 py-2 rounded-xl font-medium 
                         hover:opacity-90 transition-opacity text-sm"
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </header>

        <main
          className="max-w-6xl mx-auto px-4 py-8 
                         grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <ChatBox onNewMessage={handleNewMessage} />
          <History refresh={refreshCount} />
        </main>
      </div>
    </div>
  );
};

export default App;
