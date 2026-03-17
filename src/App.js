import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import BackToTop from "./components/BackToTop";
import SignInNotification from "./components/SignInNotification";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import WordCounter from "./pages/WordCounter";
import PasswordGenerator from "./pages/PasswordGenerator";
import JsonFormatter from "./pages/JsonFormatter";
import Base64Tool from "./pages/Base64Tool";
import UuidGenerator from "./pages/UuidGenerator";
import LoremGenerator from "./pages/LoremGenerator";
import UrlEncoder from "./pages/UrlEncoder";
import ColorConverter from "./pages/ColorConverter";
import MarkdownPreview from "./pages/MarkdownPreview";
import PdfMaker from "./pages/PdfMaker";
import PdfEditor from "./pages/PdfEditor";
import PdfCompressor from "./pages/PdfCompressor";
import PdfMerger from "./pages/PdfMerger";
import PdfSplitter from "./pages/PdfSplitter";
import PdfWatermark from "./pages/PdfWatermark";
import PdfRotator from "./pages/PdfRotator";
import ImageToPdf from "./pages/ImageToPdf";
import RichTextEditor from "./pages/RichTextEditor";
import CsvEditor from "./pages/CsvEditor";
import ImageResizer from "./pages/ImageResizer";
import ImageCompressor from "./pages/ImageCompressor";
import ImageConverter from "./pages/ImageConverter";
import ImageCropper from "./pages/ImageCropper";
import ImageFilters from "./pages/ImageFilters";
import ImageWatermark from "./pages/ImageWatermark";
import ImageRotator from "./pages/ImageRotator";
import ImageToBase64 from "./pages/ImageToBase64";
import NotFound from "./pages/NotFound";
import PdfToWord from "./pages/PdfToWord";
import PdfToImage from "./pages/PdfToImage";
import DocumentScanner from "./pages/DocumentScanner";
import ImageScanner from "./pages/ImageScanner";
import ExcelEditor from "./pages/ExcelEditor";
import PptViewer from "./pages/PptViewer";
import OfficeConverter from "./pages/OfficeConverter";
import CodeEditor from "./pages/CodeEditor";
import HtmlCssEditor from "./pages/HtmlCssEditor";

function App() {
  return (
    <Router>
      <AuthProvider>
      <ScrollToTop />
      <Navbar />
      <SignInNotification />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/word-counter" element={<WordCounter />} />
          <Route path="/password-generator" element={<PasswordGenerator />} />
          <Route path="/json-formatter" element={<JsonFormatter />} />
          <Route path="/base64" element={<Base64Tool />} />
          <Route path="/uuid-generator" element={<UuidGenerator />} />
          <Route path="/lorem-generator" element={<LoremGenerator />} />
          <Route path="/url-encoder" element={<UrlEncoder />} />
          <Route path="/color-converter" element={<ColorConverter />} />
          <Route path="/markdown-preview" element={<MarkdownPreview />} />
          <Route path="/pdf-maker" element={<PdfMaker />} />
          <Route path="/pdf-editor" element={<PdfEditor />} />
          <Route path="/pdf-compressor" element={<PdfCompressor />} />
          <Route path="/pdf-merger" element={<PdfMerger />} />
          <Route path="/pdf-splitter" element={<PdfSplitter />} />
          <Route path="/pdf-watermark" element={<PdfWatermark />} />
          <Route path="/pdf-rotator" element={<PdfRotator />} />
          <Route path="/image-to-pdf" element={<ImageToPdf />} />
          <Route path="/rich-text-editor" element={<RichTextEditor />} />
          <Route path="/csv-editor" element={<CsvEditor />} />
          <Route path="/image-resizer" element={<ImageResizer />} />
          <Route path="/image-compressor" element={<ImageCompressor />} />
          <Route path="/image-converter" element={<ImageConverter />} />
          <Route path="/image-cropper" element={<ImageCropper />} />
          <Route path="/image-filters" element={<ImageFilters />} />
          <Route path="/image-watermark" element={<ImageWatermark />} />
          <Route path="/image-rotator" element={<ImageRotator />} />
          <Route path="/image-to-base64" element={<ImageToBase64 />} />
          <Route path="/pdf-to-word" element={<PdfToWord />} />
          <Route path="/pdf-to-image" element={<PdfToImage />} />
          <Route path="/document-scanner" element={<DocumentScanner />} />
          <Route path="/image-scanner" element={<ImageScanner />} />
          <Route path="/excel-editor" element={<ExcelEditor />} />
          <Route path="/ppt-viewer" element={<PptViewer />} />
          <Route path="/office-converter" element={<OfficeConverter />} />
          <Route path="/code-editor" element={<CodeEditor />} />
          <Route path="/html-css-editor" element={<HtmlCssEditor />} />
          <Route path="*" element={<NotFound />} /> 
        </Routes>
      </main>
      <Footer />
      <BackToTop />
      </AuthProvider>
    </Router>
  );
}

export default App;
