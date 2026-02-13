import React from 'react';
import {AbsoluteFill} from 'remotion';
import '../styles/scanlines.css';

export const Scanlines: React.FC = () => {
	return (
		<AbsoluteFill className="scanlines">
			<div className="scanlines-overlay" />
		</AbsoluteFill>
	);
};
