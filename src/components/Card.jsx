import React from "react";
import { useNavigate } from "react-router-dom";
import "./Card.css";

// Helper to map card titles to routes
const titleToRoute = {
  "Text Summarization": "/text-summarization",
  "Video Gallery": "/video",
  "Text To Image": "/image",
  "Resume JD analyzer": "/resume",
  "PDF Summarizer": "/pdf_summarizer",
  "Audio": "/audio",
};

const Card = ({ title, description, image }) => {
  const navigate = useNavigate();
  const handleClick = () => {
    const route = titleToRoute[title] || "/";
    navigate(route);
  };
  return (
    <div className="card" onClick={handleClick} style={{ cursor: "pointer" }}>
      <img src={image} alt={title} className="card-image" />
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
    </div>
  );
};

export default Card;
