import React, { useState } from 'react';
import './Video.css';

const Video = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && /\.(png|jpg|jpeg)$/i.test(file.name)) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError(null);
    } else {
      setSelectedFile(null);
      setPreviewUrl(null);
      setError('Please select a valid image file (.png, .jpg, .jpeg)');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFile) return;
    setIsSubmitting(true);
    setResponse(null);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      const res = await fetch('http://127.0.0.1:8000/video', {
        method: 'POST',
        body: formData,
      });
      if (!res.ok) throw new Error('Network response was not ok');
      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="video-upload-container">
      <div className="video-upload-header">
        <h2 className="video-upload-title">Upload Image for Video Processing</h2>
      </div>
      <form onSubmit={handleSubmit} className="video-upload-form">
        <label className="video-upload-label">
          Select Image (.png, .jpg, .jpeg):
          <input
            type="file"
            accept=".png,.jpg,.jpeg"
            onChange={handleFileChange}
            className="video-upload-input"
            required
          />
        </label>
        <button
          type="submit"
          disabled={isSubmitting || !selectedFile}
          className="video-upload-btn"
        >
          {isSubmitting ? 'Uploading...' : 'Upload Image'}
        </button>
      </form>
      {previewUrl && (
        <img src={previewUrl} alt="Preview" className="video-upload-preview" />
      )}
      {response && (
        <div className="video-upload-response">
          
          {response.video ? (
            <>
              <div style={{marginBottom: '8px', color: '#6c63ff', fontWeight: 600}}>Video Output:</div>
              <video
                controls
                className="video-upload-preview"
                style={{maxWidth: '100%', borderRadius: '10px'}}
              >
                <source src={`data:video/mp4;base64,${response.video}`} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </>
          ) : (
            <div style={{color: '#d32f2f', fontWeight: 600}}>
              No video found in response.<br />
              Check if backend returns a valid base64 mp4 string in the 'video' field.
            </div>
          )}
        </div>
      )}
      {error && (
        <div className="video-upload-error">{error}</div>
      )}
    </div>
  );
};

export default Video;
