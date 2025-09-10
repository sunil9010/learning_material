import React from "react";
import { Routes, Route } from "react-router-dom";
import SyllabusList from "./SyllabusList.jsx";
import PDFViewer from "./PDFViewer.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SyllabusList />} />
      <Route path="/view/:fileName" element={<PDFViewer />} />
    </Routes>
  );
}
