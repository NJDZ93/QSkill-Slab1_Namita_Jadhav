import { useState } from "react";

export default function Translator() {
  const [text, setText] = useState("");
  const [translated, setTranslated] = useState("");
  const [lang, setLang] = useState("hi");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const translateText = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setTranslated("");

    try {
      const response = await fetch(
        `https://free-google-translator.p.rapidapi.com/external-api/free-google-translator?from=en&to=${lang}&query=${encodeURIComponent(
          text
        )}`,
        {
          method: "POST",
          headers: {
            "x-rapidapi-key": "298a2213fbmsh633deb74307f0f4p19ec9bjsn2fd72ed1aaed",
            "x-rapidapi-host": "free-google-translator.p.rapidapi.com",
          },
        }
      );

      const data = await response.json();
      if (data?.translation) setTranslated(data.translation);
      else alert("Translation failed");
    } catch (err) {
      console.error(err);
      alert("API error");
    }

    setLoading(false);
  };

  const copyToClipboard = async () => {
    if (!translated) return;
    await navigator.clipboard.writeText(translated);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={`px-4 sm:px-6 py-10 sm:py-14 min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 to-gray-800 text-white"
          : "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"
      }`}
    >
      <div className="max-w-5xl mx-auto">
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
            Translation Tool
          </span>

          <h1
            className="text-4xl sm:text-5xl font-bold mb-2"
            style={{
              textShadow: darkMode ? "0 2px 4px rgba(0,0,0,0.5)" : "none",
            }}
          >
            <span className={darkMode ? "text-white" : "text-black"}>
              Translate with
            </span>{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Ease
            </span>
          </h1>

          <p className={`text-sm sm:text-base mt-3 transition-colors duration-300 ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}>
            Enter English text and instantly translate it to your favourite language
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
          {/* Input Card */}
          <div
            className={`rounded-2xl p-5 sm:p-6 transition-all duration-300 ${
              darkMode
                ? "bg-gray-800/90 backdrop-blur-sm shadow-2xl shadow-gray-900/50 border border-gray-700"
                : "bg-white/90 backdrop-blur-sm shadow-2xl shadow-blue-100/50 border border-gray-200"
            }`}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-colors duration-300 ${
                darkMode
                  ? "bg-blue-900/50 text-blue-300 border border-blue-700"
                  : "bg-blue-100 text-blue-700 border border-blue-300"
              }`}>
                EN
              </span>
              <h2 className={`text-lg font-semibold transition-colors duration-300 ${
                darkMode ? "text-gray-300" : "text-gray-700"
              }`}>
                English
              </h2>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 rounded-xl blur opacity-30"></div>
              <textarea
                className={`relative w-full h-40 p-4 rounded-xl border outline-none resize-none transition-all duration-300 ${
                  darkMode
                    ? "bg-gray-900/80 text-white placeholder-gray-500 border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50"
                    : "bg-gray-50/80 text-gray-800 placeholder-gray-400 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50"
                }`}
                placeholder="Type your text in English..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>

            <p className={`text-xs mt-3 transition-colors duration-300 ${
              darkMode ? "text-gray-400" : "text-gray-500"
            }`}>
              {text.length} characters
            </p>
          </div>

          {/* Output Card */}
          <div
            className={`rounded-2xl p-5 sm:p-6 transition-all duration-300 ${
              darkMode
                ? "bg-gray-800/90 backdrop-blur-sm shadow-2xl shadow-gray-900/50 border border-gray-700"
                : "bg-white/90 backdrop-blur-sm shadow-2xl shadow-blue-100/50 border border-gray-200"
            }`}
          >
            <div className="flex items-center justify-between mb-5">
              <select
                className={`px-4 py-2.5 rounded-lg border text-sm font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  darkMode
                    ? "bg-gray-900 text-white border-gray-600"
                    : "bg-gray-50 text-gray-800 border-gray-300"
                }`}
                value={lang}
                onChange={(e) => setLang(e.target.value)}
              >
                <option value="hi">Hindi</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="ko">Korean</option>
                <option value="ar">Arabic</option>
                <option value="mr">Marathi</option>
              </select>

              <button
                onClick={copyToClipboard}
                className={`text-sm font-semibold transition-all duration-300 ${
                  darkMode
                    ? copied
                      ? "text-green-400"
                      : "text-blue-400 hover:text-blue-300"
                    : copied
                    ? "text-green-600"
                    : "text-blue-600 hover:text-blue-700"
                }`}
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            <div
              className={`h-40 p-4 rounded-xl border overflow-y-auto transition-all duration-300 ${
                darkMode
                  ? "bg-gray-900/80 border-gray-600"
                  : "bg-gray-50/80 border-gray-300"
              }`}
            >
              {translated ? (
                <p className={`leading-relaxed transition-colors duration-300 ${
                  darkMode ? "text-gray-100" : "text-gray-800"
                }`}>
                  {translated}
                </p>
              ) : (
                <p className={`text-center py-10 transition-colors duration-300 ${
                  darkMode ? "text-gray-500" : "text-gray-400"
                }`}>
                  Translation will appear here...
                </p>
              )}
            </div>

            <p className={`text-xs mt-3 transition-colors duration-300 ${
              darkMode ? "text-gray-400" : "text-gray-500"
            }`}>
              {translated.length} characters
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="text-center mt-8 sm:mt-10">
          <button
            onClick={translateText}
            disabled={loading}
            className={`px-8 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              loading ? "opacity-80 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Translating..." : "Translate"}
          </button>
        </div>
      </div>
    </div>
  );
}