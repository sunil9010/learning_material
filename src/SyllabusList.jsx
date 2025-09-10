import React, { useState, useEffect } from "react";
import { FileText, Search, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

export default function SyllabusList() {
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);

  // Enable dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const topics = [
'Programming with Python',
'Variables and Data Types',
'Sequence of Instructions',
'Input and Output Basics',
'Type Conversions',
'Relational Operators',
'Logical Operators',
'Conditional Statements',
'Problem Solving & Debugging - 1',
'Problem Solving & Debugging - 2',
'Nested Conditional Statements',
'While Loops',
'Practice Questions on WhileLoop',
'For Loop',
'Practice Questions on Forloop',
'Hallow Pattern Approach',
'String Methods',
'Practice Questions on String Methods',
// 'Problem Solving & Debugging - 3',
'Nested Loops',
'Loop Control Statements',
'Comparing Strings and Naming Variables',
'Problem Solving & Debugging - 4',
'Problem Solving & Debugging - 5',
'Lists',
'Working with Lists',
'Lists and Strings',
'Functions',
'Function Arguments',
'Built-in Functions',
'Function Call-stack & Recursion',
'List Methods',
'Tuples and Sequence',
'Sets',
'Set Operations',
'Problem Solving & Debugging - 6',
'Nested Lists and String Formatting',
'Dictionary',
'Working with Dictionary',
'Built-in Functions Additional',
'Introduction to Object Oriented Programming',
'Introduction to Object Oriented Programming - 2',
'Class and Objects',
'Attributes and Methods',
'Inheritance - 1',
'Inheritance - 2',
'Python Library',
'Scope and Names',
'Errors and Exceptions',
'Working with Dates and Time',
];

  const formatFileName = (topic) =>
  topic
    .trim()
    .replace(/\s+/g, "_")   // ✅ correct regex for spaces
    .replace(/&/g, "and")   // replace & with 'and'
    .replace(/-/g, "")      // remove dashes
    .toLowerCase() + ".pdf";



  const filteredTopics = topics.filter((topic) =>
    topic.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:to-slate-950 transition-colors duration-500">
      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-indigo-500 to-pink-500 z-50"
        style={{ width: `${scrollProgress}%` }}
      ></div>

      <div className="max-w-4xl mx-auto p-6 md:p-10">
        {/* Sticky header */}
        <header className="sticky top-0 z-40 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 mb-10">
          <div className="py-5 text-center">
            <BookOpen className="w-10 h-10 text-indigo-600 dark:text-indigo-400 mx-auto mb-3" />
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
              Python Cheat Sheets
            </h1>

            <div className="flex justify-center gap-3 mt-5 px-4">
              <div className="relative w-full max-w-sm">
                <input
                  type="text"
                  placeholder="Search topics..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                />
                <Search className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
              </div>

              {/* <button
                onClick={() => setDarkMode(!darkMode)}
                className="inline-flex items-center px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-medium shadow-md hover:opacity-90 transition"
              >
                {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
              </button> */}
            </div>
          </div>
        </header>

        {/* Main list */}
        <main>
          {filteredTopics.length > 0 ? (
            <ul className="divide-y divide-slate-200 dark:divide-slate-700 border rounded-xl bg-white dark:bg-slate-800 shadow-md overflow-hidden">
             {filteredTopics.map((topic, i) => (
  <li key={i}>
    <Link
      to={`/view/${formatFileName(topic)}`}   // ✅ not /pdfs
      className="flex items-center justify-between px-5 py-4 text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-slate-700 transition-all group"
    >
      <span className="flex items-center gap-3">
        <FileText className="w-5 h-5 text-indigo-500 group-hover:scale-110 transition-transform" />
        <span className="font-medium">{topic}</span>
      </span>
      <span className="text-sm text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
        View →
      </span>
    </Link>
  </li>
))}

            </ul>
          ) : (
            <p className="text-center text-slate-500 dark:text-slate-400 mt-10">
              No topics found.
            </p>
          )}
        </main>
      </div>
    </div>
  );
}
