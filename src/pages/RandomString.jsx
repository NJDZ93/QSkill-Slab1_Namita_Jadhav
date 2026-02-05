import { useState } from "react";

export default function RandomString() {
  const [randomString, setRandomString] = useState("");
  const [length, setLength] = useState(8);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const generateString = () => {
    let chars = "";
    if (useUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (useLower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (useNumbers) chars += "0123456789";

    if (!chars) {
      alert("Select at least one character type");
      return;
    }

    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setRandomString(result);
  };

  const copyToClipboard = () => {
    if (!randomString) return;
    navigator.clipboard.writeText(randomString);
    alert("Copied to clipboard!");
  };

  return (
    <div
      className={`px-4 sm:px-6 py-10 sm:py-14 min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 to-gray-800 text-white"
          : "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"
      }`}
    >
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 relative">
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
            className={`absolute right-0 top-0 px-4 py-2 text-sm rounded-lg border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              darkMode
                ? "bg-gray-700 text-white border-gray-600 hover:bg-gray-600"
                : "bg-white text-black border-black hover:bg-gray-100"
            }`}
          >
            {darkMode ? "🌙 Night Mode" : "🌞 Day Mode"}
          </button>

          <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 transition-colors duration-300 ${
            darkMode 
              ? "bg-blue-900/30 text-blue-300" 
              : "bg-blue-100 text-blue-600"
          }`}>
            Utility Tool
          </span>

          <h1
            className="text-4xl sm:text-5xl font-bold mb-2"
            style={{
              textShadow: darkMode ? "0 2px 4px rgba(0,0,0,0.5)" : "none",
            }}
          >
            <span className={darkMode ? "text-white" : "text-black"}>
              Random
            </span>{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              String Generator
            </span>
          </h1>

          <p className={`text-sm sm:text-base mt-3 transition-colors duration-300 ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}>
            Generate secure random strings instantly
          </p>
        </div>

        {/* Card */}
        <div
          className={`rounded-2xl p-6 sm:p-8 transition-all duration-300 ${
            darkMode
              ? "bg-gray-800/90 backdrop-blur-sm shadow-2xl shadow-gray-900/50"
              : "bg-white/90 backdrop-blur-sm shadow-2xl shadow-blue-100/50"
          }`}
        >
          {/* Output */}
          <div className="mb-8">
            <label className={`block text-sm font-semibold mb-3 transition-colors duration-300 ${
              darkMode ? "text-gray-300" : "text-gray-700"
            }`}>
              Generated String
            </label>
            <div
              className={`min-h-16 flex items-center justify-between px-4 sm:px-6 rounded-xl text-base sm:text-lg font-mono transition-all duration-300 ${
                darkMode
                  ? "bg-gray-900/50 text-white border border-gray-600"
                  : "bg-gray-50/80 text-gray-800 border border-gray-200"
              }`}
            >
              <span className="break-all">{randomString || "Click generate"}</span>
              {randomString && (
                <button
                  onClick={copyToClipboard}
                  className="text-blue-500 hover:text-blue-400 text-sm font-semibold hover:underline ml-4 whitespace-nowrap transition-colors duration-300"
                >
                  Copy
                </button>
              )}
            </div>
          </div>

          {/* Length Slider */}
          <div className="mb-8">
            <label className={`block text-sm font-semibold mb-3 transition-colors duration-300 ${
              darkMode ? "text-gray-300" : "text-gray-700"
            }`}>
              Length: <span className="text-blue-500">{length}</span>
            </label>
            <div className="relative">
              <input
                type="range"
                min="4"
                max="32"
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
                className={`w-full h-2 rounded-lg appearance-none cursor-pointer transition-colors duration-300 ${
                  darkMode 
                    ? "bg-gray-700 accent-blue-500" 
                    : "bg-gray-200 accent-blue-500"
                }`}
              />
              <div className="flex justify-between text-xs mt-2 px-1">
                {[4, 8, 12, 16, 20, 24, 28, 32].map((value) => (
                  <span
                    key={value}
                    className={`transition-colors duration-300 ${
                      darkMode ? "text-gray-400" : "text-gray-500"
                    } ${length >= value ? "font-bold text-blue-500" : ""}`}
                  >
                    {value}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Options */}
          <div className="mb-10">
            <label className={`block text-sm font-semibold mb-4 transition-colors duration-300 ${
              darkMode ? "text-gray-300" : "text-gray-700"
            }`}>
              Character Types
            </label>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {[
                { label: "Uppercase (A-Z)", state: useUpper, setter: setUseUpper },
                { label: "Lowercase (a-z)", state: useLower, setter: setUseLower },
                { label: "Numbers (0-9)", state: useNumbers, setter: setUseNumbers },
              ].map((option, index) => (
                <label
                  key={index}
                  className={`flex items-center gap-3 cursor-pointer p-3 rounded-lg transition-all duration-300 ${
                    darkMode
                      ? option.state
                        ? "bg-blue-900/30"
                        : "bg-gray-700/50 hover:bg-gray-700"
                      : option.state
                      ? "bg-blue-50"
                      : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={option.state}
                      onChange={() => option.setter(!option.state)}
                      className="sr-only"
                    />
                    <div className={`w-6 h-6 rounded-md flex items-center justify-center transition-all duration-300 ${
                      option.state
                        ? "bg-blue-500"
                        : darkMode
                        ? "bg-gray-600 border border-gray-500"
                        : "bg-white border border-gray-300"
                    }`}>
                      {option.state && (
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span className={`text-sm font-medium transition-colors duration-300 ${
                    darkMode ? "text-gray-200" : "text-gray-700"
                  }`}>
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Button */}
          <div className="text-center">
            <button
              onClick={generateString}
              className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-transparent"
            >
              Generate String
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}