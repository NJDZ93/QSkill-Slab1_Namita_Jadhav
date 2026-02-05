import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import Translator from "./pages/Translator";
import RandomString from "./pages/RandomString";

function Navbar() {
  const location = useLocation();

  const linkBase =
    "px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200";
  const active =
    "bg-blue-600 text-white shadow";
  const inactive =
    "text-blue-600 hover:bg-blue-100 dark:text-blue-400 dark:hover:bg-blue-900";

  return (
    <nav className="w-full bg-white dark:bg-[#1a1a1a] border-b border-blue-100 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-lg">
          🌐 TextTools
        </div>

        {/* Nav Links */}
        <div className="flex gap-2 bg-blue-50 dark:bg-gray-800 p-1 rounded-xl">
          <Link
            to="/"
            className={`${linkBase} ${
              location.pathname === "/" ? active : inactive
            }`}
          >
            Translator
          </Link>

          <Link
            to="/generator"
            className={`${linkBase} ${
              location.pathname === "/generator" ? active : inactive
            }`}
          >
            Generator
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 dark:bg-[#242424] text-gray-900 dark:text-white">
        <Navbar />

        <main className="max-w-6xl mx-auto px-6 py-10">
          <Routes>
            <Route path="/" element={<Translator />} />
            <Route path="/generator" element={<RandomString />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
