import React, { useState } from 'react';
import styles from './TextSummarization.module.css';


const TextSummarization = () => {
	const [text, setText] = useState('');
	const [summary, setSummary] = useState('');
	const [keywords, setKeywords] = useState([]);
	const [sentiment, setSentiment] = useState(null);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [copied, setCopied] = useState(false);

	const handleChange = (e) => {
		setText(e.target.value);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setSummary('');
		setKeywords([]);
		setSentiment(null);
		setIsSubmitting(true);
		try {
			const response = await fetch('http://127.0.0.1:8000/text', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ text }),
			});
			if (!response.ok) {
				throw new Error('Network response was not ok');
			}
			const result = await response.json();
			setSummary(result.summary || 'No summary returned.');
			setKeywords(Array.isArray(result.keywords) ? result.keywords : []);
			setSentiment(result.sentiment || null);
		} catch (error) {
			setSummary('Error: ' + error.message);
			setKeywords([]);
			setSentiment(null);
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className={styles.container}>
			<div className={styles.title}>Text Summarization</div>
			<form className={styles.form} onSubmit={handleSubmit}>
				<textarea
					className={styles.textarea}
					name="text"
					value={text}
					onChange={handleChange}
					placeholder="Enter your text here..."
					required
				/>
				<button
					className={styles.button}
					type="submit"
					disabled={isSubmitting}
				>
					{isSubmitting && (
						<span className={styles.spinner}></span>
					)}
					{isSubmitting ? 'Summarizing...' : 'Summarize'}
				</button>
			</form>
			{(summary || (keywords && keywords.length > 0)) && (
				<div style={{marginTop: '28px', padding: '18px', background: '#f7f8ff', borderRadius: '10px', boxShadow: '0 2px 8px rgba(76,76,180,0.08)'}}>
					{summary && <>
						<h3 style={{color:'#6c63ff', marginBottom:'10px', display:'flex', alignItems:'center', justifyContent:'center', gap:'10px'}}>
							Summary
							<span className={styles.copyBtnBox}>
								<button
									className={styles.copyBtnStyled}
									title="Copy summary"
									onClick={() => {
										navigator.clipboard.writeText(summary);
										setCopied(true);
										setTimeout(() => setCopied(false), 1200);
									}}
									style={{display:'flex',alignItems:'center',gap:'8px'}}
								>
									<span className={styles.copyIcon}>
										<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
									</span>
									Copy
								</button>
								{copied && <span style={{color:'#48c6ef', fontSize:'1em', marginLeft:'6px'}}>Copied!</span>}
							</span>
						</h3>
						<div style={{fontSize:'1.1rem', color:'#3b3b6d', marginBottom: keywords.length || sentiment ? '18px' : 0}}>{summary}</div>

						{sentiment && (
							<div style={{marginBottom: keywords.length ? '18px' : 0}}>
								<h4 style={{color:'#6c63ff', marginBottom:'6px'}}>Sentiment</h4>
								<div style={{fontSize:'1.05rem', color:'#3b3b6d'}}>
									Type: <span style={{fontWeight:'bold'}}>{sentiment.sentiment}</span>
									{typeof sentiment.scores !== 'undefined' && (
										<span style={{marginLeft:'12px'}}>Score: <span style={{fontWeight:'bold'}}>{sentiment.scores}</span></span>
									)}
								</div>
							</div>
						)}
					</>}
					{keywords && keywords.length > 0 && <>
						<h3 style={{color:'#6c63ff', marginBottom:'10px'}}>Keywords</h3>
						<div style={{display:'flex', flexWrap:'wrap', gap:'10px', justifyContent:'center'}}>
							{keywords.map((kw, idx) => (
								<span key={idx} style={{background:'#e0e7ff', color:'#3b3b6d', borderRadius:'6px', padding:'6px 14px', fontSize:'1rem', boxShadow:'0 1px 4px rgba(60,60,120,0.07)'}}>{kw}</span>
							))}
						</div>
					</>}
				</div>
			)}
		</div>
	);
};

export default TextSummarization;
