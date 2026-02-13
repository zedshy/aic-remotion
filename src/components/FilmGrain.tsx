import React from 'react';
import {AbsoluteFill} from 'remotion';
import '../styles/film-grain.css';

export const FilmGrain: React.FC = () => {
	return (
		<AbsoluteFill className="film-grain">
			<div className="grain-overlay" />
		</AbsoluteFill>
	);
};
