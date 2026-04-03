import React from 'react';
import './App.css';
import CardsGrid from './components/CardsGrid';
import cardsData from './data/cardsData';
import { Routes, Route } from 'react-router-dom';

import TextSummarization from './pages/TextSummarization/TextSummarization';
import Video from './pages/VideoGeneration/Video';
import Image from './pages/ImageGeneration/Image';
import ResumeAnalyzer from './pages/ResumeAnalyzer/resume';
import Audio from './pages/AudioGeneration/audio';
import PdfSummarizer from './pages/PdfSummarizer/pdf_summarizer';

function App() {
  return (
    <div className="App">
      <h1>Multimedia Application</h1>
      <Routes>
        <Route path="/" element={<CardsGrid cards={cardsData} />} />
        <Route path="/text-summarization" element={<TextSummarization />} />
        <Route path="/video" element={<Video />} />
        <Route path="/image" element={<Image />} />
        <Route path="/resume" element={<ResumeAnalyzer />} />
        <Route path="/audio" element={<Audio />} />
        <Route path="/pdf_summarizer" element={<PdfSummarizer />} />
      </Routes>
    </div>
  );
}

export default App;
