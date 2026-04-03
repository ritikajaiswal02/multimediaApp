
# Multimedia AI Application

A modern React-based multimedia web application that provides AI-powered features for text summarization, PDF summarization, video generation, image generation, resume analysis, and audio generation.

## Features

- **Text Summarization:** Summarize text and analyze sentiment.
- **PDF Summarizer:** Upload PDF files and get instant AI-generated summaries.
- **Video Gallery:** Transform images into dynamic videos using AI.
- **Text To Image:** Generate images from text prompts using diffusion models.
- **Resume JD Analyzer:** Analyze resumes for semantic matching and keyword extraction.
- **Audio Generation:** Convert text into natural, high-quality speech.

## Project Structure

```
multimedia/
├── src/
│   ├── App.jsx            # Main app component
│   ├── App.css           # Global styles
│   ├── main.jsx          # Entry point
│   ├── components/
│   │   ├── Card.jsx
│   │   ├── Card.css
│   │   ├── CardsGrid.jsx
│   │   ├── CardsGrid.css
│   ├── data/
│   │   └── cardsData.js
│   ├── images/           # All card images (e.g., text_summarizer.png, video.png etc.)
│   ├── pages/
│   │   ├── AudioGeneration/
│   │   │   ├── audio.jsx
│   │   │   └── audio.css
│   │   ├── ImageGeneration/
│   │   │   ├── Image.jsx
│   │   │   └── Image.css
│   │   ├── ResumeAnalyzer/
│   │   │   ├── resume.jsx
│   │   │   └── resume.css
│   │   ├── TextSummarization/
│   │   │   ├── TextSummarization.jsx
│   │   │   └── TextSummarization.module.css
│   │   ├── VideoGeneration/
│   │   │   ├── Video.jsx
│   │   │   └── Video.css
│   │   └── PdfSummarizer/
│   │       ├── pdf_summarizer.jsx
│   │       └── pdf_summarizer.css
├── package.json
├── eslint.config.js
├── .gitignore
└── README.md
```

## Getting Started

1. **Install dependencies:**
	```sh
	npm install
	```
2. **Run the development server:**
	```sh
	npm run dev
	```
3. **Open your browser:**
	Visit `http://localhost:5173` (or the port shown in your terminal).

## Backend API
- The frontend expects a backend running at `http://127.0.0.1:8000` with endpoints for each feature (e.g., `/audio`, `/pdf_summarizer`).
- Make sure CORS is enabled on your backend for local development.

## Customization
- Add or replace images in `src/images/` for card visuals.
- Update `src/data/cardsData.js` to add new features or change card details.

## ⚠️ Note on Video Generation

- The **Video Generation feature** currently provides a basic implementation and does not generate fully realistic videos from images.  
- This limitation exists because **high-quality image-to-video models are not freely available via public APIs** (such as Hugging Face) without restrictions or high computational requirements.  
- To address this, a local depth estimation approach using the **MiDaS model via PyTorch** has been integrated to simulate motion effects and create simple video outputs.  
- While this approach demonstrates the concept of image-to-video transformation, it is **not comparable to production-level AI video generation systems**.  

## 💡 Future Improvements

- Integration with advanced video generation models when accessible  
- Use of cloud-based GPU inference for higher-quality outputs  
- Support for real-time animation pipelines  
