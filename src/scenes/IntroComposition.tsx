import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {NeonBackground} from '../components/NeonBackground';
import '../styles/cyberpunk.css';

export const IntroComposition: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();

	// Animation progress from 0 to 1
	const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill className="cyberpunk-container">
			<NeonBackground />
			<div className="cyberpunk-background">
				<div className="circle-container">
					<div
						className="circle"
						style={{
							transform: `scale(${interpolate(progress, [0, 1], [0.5, 1])})`,
							opacity: progress,
						}}
					/>
					<div
						className="circle-ring"
						style={{
							transform: `rotate(${progress * 360}deg)`,
						}}
					/>
				</div>
				<div className="title-container">
					<h1 className="cyberpunk-title">AI AUTOMATION</h1>
					<div
						className="subtitle"
						style={{
							opacity: interpolate(progress, [0.5, 1], [0, 1]),
						}}
					>
						CIRCLE INTRO
					</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};
