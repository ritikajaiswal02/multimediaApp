import React, { useState } from 'react';
import './audio.css';

const Audio = () => {
	const [text, setText] = useState('');
	const [loading, setLoading] = useState(false);
	const [response, setResponse] = useState(null);
	const [error, setError] = useState(null);

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError(null);
		setResponse(null);
		try {
			const res = await fetch('http://127.0.0.1:8000/audio', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ text }),
			});
			if (!res.ok) throw new Error('Failed to generate audio');
			const data = await res.json();
			setResponse(data);
		} catch (err) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="audio-generation-container">
			<h2>Audio Generation</h2>
			<form onSubmit={handleSubmit}>
				<textarea
					value={text}
					onChange={(e) => setText(e.target.value)}
					placeholder="Enter text to generate audio..."
					rows={6}
					style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}
					required
				/>
				<br />
				<button type="submit" disabled={loading} style={{ marginTop: '1rem', padding: '0.5rem 1.5rem', fontSize: '1rem' }}>
					{loading ? 'Generating...' : 'Generate Audio'}
				</button>
			</form>
				{error && <div className="error">{error}</div>}
				{response && (
					<div className="audio-output">
						<h3>Audio Output</h3>
						{response.audio_url ? (
							<div className="audio-controls">
								<audio controls src={`http://127.0.0.1:8000${response.audio_url}`} />
								<a
									href={`http://127.0.0.1:8000${response.audio_url}`}
									download="generated-audio.mp3"
									className="download-btn"
								>
									Download
								</a>
							</div>
						) : (
							<pre>{JSON.stringify(response, null, 2)}</pre>
						)}
					</div>
				)}
		</div>
	);
};

export default Audio;
