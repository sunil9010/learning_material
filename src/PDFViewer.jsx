import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function PDFViewer() {
  const navigate = useNavigate();
  const { fileName } = useParams();
  const [loading, setLoading] = useState(true); // ✅ loader state

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-900">
      {/* Header */}
      <header className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 shadow sticky top-0 z-40">
        <button
          onClick={() => navigate(-1)}
          className="px-3 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600"
        >
          ← Back
        </button>
        <h1 className="text-lg font-semibold ml-3">
          {fileName.replace(/_/g, " ").replace(/.pdf$/, "")}
        </h1>
      </header>

      {/* Main PDF Section */}
      <main className="flex-1 relative">
        {/* Loader overlay */}
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-900 z-10">
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {/* iFrame */}
        <div style={{ height: "100vh" }}>
          <iframe
            src={`/pdfs/${fileName}`}
            title="PDF Viewer"
            width="100%"
            height="100%"
            style={{ border: "none" }}
            onLoad={() => setLoading(false)} // ✅ hide loader when PDF loads
          />
        </div>
      </main>
    </div>
  );
}
