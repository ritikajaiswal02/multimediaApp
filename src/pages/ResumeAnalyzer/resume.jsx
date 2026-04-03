import React, { useState } from 'react';
import './resume.css';

const ResumeAnalyzer = () => {
	const [jobDescription, setJobDescription] = useState('');
	const [resumeFile, setResumeFile] = useState(null);
	const [loading, setLoading] = useState(false);
	const [response, setResponse] = useState(null);

	const handleFileChange = (e) => {
		setResumeFile(e.target.files[0]);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!jobDescription || !resumeFile) {
			alert('Please provide both job description and resume PDF.');
			return;
		}
		setLoading(true);
		setResponse(null);
		const formData = new FormData();
		formData.append('jobDescription', jobDescription);
		formData.append('resume', resumeFile);
		try {
			const res = await fetch('http://127.0.0.1:8000/resume', {
				method: 'POST',
				body: formData,
			});
			const data = await res.json();
			setResponse(data);
		} catch (err) {
			setResponse({ error: 'Failed to analyze resume.' });
		}
		setLoading(false);
	};

	return (
		<div className="resume-analyzer-container">
			<h2>Resume Analyzer</h2>
			<form className="resume-form" onSubmit={handleSubmit}>
				<label htmlFor="jobDescription">Job Description:</label>
				<textarea
					id="jobDescription"
					value={jobDescription}
					onChange={(e) => setJobDescription(e.target.value)}
					rows={6}
					placeholder="Paste the job description here..."
					required
				/>
				<label htmlFor="resume">Upload Resume (PDF):</label>
				<input
					id="resume"
					type="file"
					accept="application/pdf"
					onChange={handleFileChange}
					required
				/>
				<button type="submit" disabled={loading}>
					{loading ? 'Analyzing...' : 'Submit'}
				</button>
			</form>

			{response && (
				<div className="resume-response">
					{response.error ? (
						<span className="error">{response.error}</span>
					) : (
						<div>
							<h3>Match Score</h3>
							<PieChart score={response.match_score} />
							<div style={{ margin: '16px 0 8px 0', fontWeight: 600 }}>
								Score: <span style={{ color: '#4f8cff' }}>{response.match_score}</span>
							</div>
							<div>
								<strong>Matched Keywords:</strong>
								<ul style={{ margin: '8px 0 0 18px' }}>
									{response.matched_keywords && response.matched_keywords.map((kw, i) => (
										<li key={i} style={{ color: '#2a3a5e', fontWeight: 500 }}>{kw}</li>
									))}
								</ul>
							</div>
						</div>
					)}
				</div>
			)}
		</div>
	);
};

// PieChart component for match score
const PieChart = ({ score }) => {
	// score is a string like "78.34%"
	const percent = parseFloat(score);
	const size = 120;
	const stroke = 16;
	const radius = (size - stroke) / 2;
	const circ = 2 * Math.PI * radius;
	const offset = circ - (percent / 100) * circ;
	return (
		<svg width={size} height={size} style={{ display: 'block', margin: '0 auto' }}>
			<circle
				cx={size / 2}
				cy={size / 2}
				r={radius}
				fill="none"
				stroke="#e0e7ef"
				strokeWidth={stroke}
			/>
			<circle
				cx={size / 2}
				cy={size / 2}
				r={radius}
				fill="none"
				stroke="#4f8cff"
				strokeWidth={stroke}
				strokeDasharray={circ}
				strokeDashoffset={offset}
				strokeLinecap="round"
				style={{ transition: 'stroke-dashoffset 0.7s' }}
			/>
			<text
				x="50%"
				y="50%"
				textAnchor="middle"
				dy="0.35em"
				fontSize="1.5rem"
				fontWeight="bold"
				fill="#2a3a5e"
			>
				{score}
			</text>
		</svg>
	);
};

export default ResumeAnalyzer;
