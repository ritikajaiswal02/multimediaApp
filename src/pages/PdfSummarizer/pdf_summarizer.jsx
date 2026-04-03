import React, { useState } from 'react';
import './pdf_summarizer.css';

const PdfSummarizer = () => {
	const [file, setFile] = useState(null);
	const [loading, setLoading] = useState(false);
	const [response, setResponse] = useState(null);
	const [error, setError] = useState(null);

	const handleFileChange = (e) => {
		setFile(e.target.files[0]);
		setResponse(null);
		setError(null);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!file) {
			setError('Please select a PDF file.');
			return;
		}
		setLoading(true);
		setError(null);
		setResponse(null);
		const formData = new FormData();
		formData.append('pdf', file); 
		try {
			const res = await fetch('http://127.0.0.1:8000/pdf_summarizer', {
				method: 'POST',
				body: formData,
			});
			if (!res.ok) throw new Error('Failed to summarize PDF');
			const data = await res.json();
			setResponse(data);
		} catch (err) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="pdf-summarizer-container">
			<h2>PDF Summarizer</h2>
			<form onSubmit={handleSubmit}>
				<input
					type="file"
					accept="application/pdf"
					onChange={handleFileChange}
					required
				/>
				<br />
				<button type="submit" disabled={loading} style={{ marginTop: '1rem', padding: '0.5rem 1.5rem', fontSize: '1rem' }}>
					{loading ? 'Summarizing...' : 'Summarize PDF'}
				</button>
			</form>
			{error && <div className="error">{error}</div>}
			{response && (
				<div className="summary-output">
					<h3>Summary</h3>
					<div className="summary-text">
						{response.summary}
					</div>
				</div>
			)}
		</div>
	);
};

export default PdfSummarizer;
