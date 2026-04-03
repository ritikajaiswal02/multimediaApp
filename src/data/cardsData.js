
// Import images for Vite/React
import textSummarizerImg from '../images/text_summarizer.png';
import videoImg from '../images/video.png';
import photoImg from '../images/photo.png';
import pdfImg from '../images/pdf.png';
import resumeImg from '../images/resume.png';
import audioImg from '../images/audio.png';

const cardsData = [
  {
    title: "Text Summarization",
    description: "Summarize text and generate sentiment analysis.",
    image: textSummarizerImg,
  },
  {
    title: "Video Gallery",
    description: "Transform images into dynamic videos using AI-powered animation and motion generation.",
    image: videoImg,
  },
  {
    title: "Text To Image",
    description: "Generate images from text prompts using AI-powered diffusion models",
    image: photoImg,
  },
  {
    title: "PDF Summarizer",
    description: "Summarize PDF documents instantly using AI-powered language models for quick insights.",
    image: pdfImg,
  },
  {
    title: "Resume JD analyzer",
    description: "Analyze resumes using AI-powered semantic matching and keyword extraction.",
    image: resumeImg,
  },
  {
    title: "Audio",
    description: "Convert text into natural, high-quality speech with AI-powered audio generation.",
    image: audioImg,
  },
];

export default cardsData;
