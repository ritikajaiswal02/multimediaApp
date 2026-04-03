
import React, { useState } from 'react';
import './Image.css';


const Image = () => {
	const [prompt, setPrompt] = useState('');
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [response, setResponse] = useState(null);

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!prompt.trim()) return;
		setIsSubmitting(true);
		setResponse(null);
		try {
			const res = await fetch('http://127.0.0.1:8000/image', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ prompt }),
			});
			if (!res.ok) throw new Error('Network response was not ok');
			const data = await res.json();
			setResponse(data);
		} catch (err) {
			setResponse({ error: err.message });
		} finally {
			setIsSubmitting(false);
		}
	};


	return (
		<div className="image-upload-container">
			<div className="image-upload-header">
				<span className="image-upload-icon">
					<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#6c63ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"/></svg>
				</span>
				<h2 className="image-upload-title">AI Image Generator</h2>
			</div>
			<form onSubmit={handleSubmit} className="image-upload-form">
				<label htmlFor="prompt-input" className="image-upload-label">
					<span className="image-upload-label-text">Enter your prompt</span>
					<input
						id="prompt-input"
						type="text"
						value={prompt}
						onChange={e => setPrompt(e.target.value)}
						className="prompt-input"
						placeholder="Describe your image..."
						autoComplete="off"
						required
					/>
				</label>
				<button
					type="submit"
					disabled={isSubmitting || !prompt.trim()}
					className="image-upload-btn"
				>
					{isSubmitting ? (
						<span style={{display:'flex',alignItems:'center',gap:'8px'}}>
							<span className="spinner"></span>
							Generating...
						</span>
					) : (
						<span style={{display:'flex',alignItems:'center',gap:'8px'}}>
							<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V6"/><path d="M5 12l7-7 7 7"/></svg>
							Generate
						</span>
					)}
				</button>
			</form>
			{response && (
				<div className="caption-card">
					{response.error && (
						<div className="caption-text" style={{color: 'red'}}>{response.error}</div>
					)}
					{response.image && (
						<>
							<img
								src={`data:image/png;base64,${response.image}`}
								alt={response.prompt || 'Generated'}
								className="generated-image"
								style={{maxWidth: '100%', borderRadius: '10px', marginBottom: '12px'}}
							/>
							<a
								href={`data:image/png;base64,${response.image}`}
								download={response.prompt ? response.prompt.replace(/[^a-z0-9]/gi, '_').toLowerCase() + '.png' : 'generated_image.png'}
								className="download-btn fancy-download-btn"
								style={{
									marginTop: '8px',
									display: 'inline-flex',
									alignItems: 'center',
									gap: '8px',
									padding: '10px 20px',
									background: 'linear-gradient(90deg, #6c63ff 0%, #48c6ef 100%)',
									color: '#fff',
									border: 'none',
									borderRadius: '25px',
									textDecoration: 'none',
									fontWeight: 700,
									boxShadow: '0 4px 14px rgba(76,99,255,0.15)',
									transition: 'transform 0.2s, box-shadow 0.2s',
									cursor: 'pointer',
								}}
								onMouseOver={e => {
									e.currentTarget.style.transform = 'scale(1.07)';
									e.currentTarget.style.boxShadow = '0 8px 24px rgba(76,99,255,0.25)';
								}}
								onMouseOut={e => {
									e.currentTarget.style.transform = 'scale(1)';
									e.currentTarget.style.boxShadow = '0 4px 14px rgba(76,99,255,0.15)';
								}}
							>
								<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
								<span>Download Image</span>
							</a>
						</>
					)}
					{response.prompt && (
						<div className="caption-title">Prompt</div>
					)}
					{response.prompt && (
						<div className="caption-text">{response.prompt}</div>
					)}
				</div>
			)}
		</div>
	);
};

export default Image;
