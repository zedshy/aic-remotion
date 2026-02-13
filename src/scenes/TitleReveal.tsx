import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {NeonBackground} from '../components/NeonBackground';
import '../styles/title-reveal.css';

const TITLE_TEXT = 'AI AUTOMATION CIRCLE';
const LETTERS = TITLE_TEXT.split('');

interface TitleRevealProps {
	startFrame?: number;
	durationInFrames?: number;
}

export const TitleReveal: React.FC<TitleRevealProps> = ({
	startFrame = 0,
	durationInFrames = 210, // 7 seconds at 30fps (to accommodate tagline at 6s)
}) => {
	const frame = useCurrentFrame();
	const {durationInFrames: videoDuration} = useVideoConfig();

	// Calculate relative frame within this scene
	// If startFrame is 0, we're a standalone composition, use frame directly
	const relativeFrame = startFrame === 0 ? frame : frame - startFrame;
	const isActive = startFrame === 0 || (relativeFrame >= 0 && relativeFrame < durationInFrames);

	// Glitch effect during first 1 second (30 frames at 30fps)
	const glitchDuration = 30;
	const glitchProgress = interpolate(
		relativeFrame,
		[0, glitchDuration],
		[1, 0],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);

	// Fade in during first 0.5 seconds
	const fadeInDuration = 15;
	const fadeInOpacity = interpolate(
		relativeFrame,
		[0, fadeInDuration],
		[0, 1],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);

	// Letter reveal: letters appear one by one
	// Total reveal time: ~1.5 seconds (45 frames)
	const totalRevealFrames = 45;
	const letterDelay = totalRevealFrames / LETTERS.length; // Delay between each letter
	const letterRevealDuration = 10; // Each letter takes 10 frames to fully appear
	
	// Glow pulse after full reveal (starts at 60% of duration)
	const pulseStartFrame = durationInFrames * 0.6;
	const pulseIntensity = interpolate(
		relativeFrame,
		[pulseStartFrame, durationInFrames],
		[1, 1.3],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);

	// Flicker effect (subtle random opacity changes)
	const flickerIntensity = Math.sin(relativeFrame * 0.3) * 0.05 + 1;

	// Subtitle animation - appears after title reveal (starts at 1.5s = 45 frames)
	const subtitleStartFrame = 45;
	const subtitleDuration = 30; // 1 second animation
	const subtitleProgress = interpolate(
		relativeFrame,
		[subtitleStartFrame, subtitleStartFrame + subtitleDuration],
		[0, 1],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);
	const subtitleBlur = interpolate(
		subtitleProgress,
		[0, 1],
		[10, 0],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);
	const subtitleYOffset = interpolate(
		subtitleProgress,
		[0, 1],
		[50, 0],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);

	// Tagline animation - appears at second 6 (frame 180)
	const taglineStartFrame = 180;
	const taglineDuration = 30; // 1 second animation
	const taglineProgress = interpolate(
		relativeFrame,
		[taglineStartFrame, taglineStartFrame + taglineDuration],
		[0, 1],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);
	
	// Tagline glow pulse (continuous after appearance)
	const taglinePulseIntensity = taglineProgress > 0 
		? 1 + Math.sin((relativeFrame - taglineStartFrame) * 0.2) * 0.2
		: 0;

	if (!isActive) {
		return null;
	}

	return (
		<AbsoluteFill className="title-reveal-container">
			<NeonBackground />
			<div
				className="title-wrapper"
				style={{
					opacity: fadeInOpacity * flickerIntensity,
					'--glitch-intensity': glitchProgress,
					'--pulse-intensity': pulseIntensity,
				} as React.CSSProperties}
			>
				{/* RGB Glitch Split Layers */}
				<div className="glitch-layer glitch-red">
					<div className="title-text">
						{LETTERS.map((letter, index) => {
							const letterStartFrame = index * letterDelay;
							const letterProgress = interpolate(
								relativeFrame,
								[letterStartFrame, letterStartFrame + letterRevealDuration],
								[0, 1],
								{
									extrapolateRight: 'clamp',
									extrapolateLeft: 'clamp',
								}
							);
							
							return (
								<span
									key={`red-${index}`}
									className="letter"
									style={{
										opacity: letterProgress,
										transform: `translateY(${(1 - letterProgress) * 20}px)`,
									}}
								>
									{letter === ' ' ? '\u00A0' : letter}
								</span>
							);
						})}
					</div>
				</div>
				
				<div className="glitch-layer glitch-green">
					<div className="title-text">
						{LETTERS.map((letter, index) => {
							const letterStartFrame = index * letterDelay;
							const letterProgress = interpolate(
								relativeFrame,
								[letterStartFrame, letterStartFrame + letterRevealDuration],
								[0, 1],
								{
									extrapolateRight: 'clamp',
									extrapolateLeft: 'clamp',
								}
							);
							
							return (
								<span
									key={`green-${index}`}
									className="letter"
									style={{
										opacity: letterProgress,
										transform: `translateY(${(1 - letterProgress) * 20}px)`,
									}}
								>
									{letter === ' ' ? '\u00A0' : letter}
								</span>
							);
						})}
					</div>
				</div>
				
				<div className="glitch-layer glitch-blue">
					<div className="title-text">
						{LETTERS.map((letter, index) => {
							const letterStartFrame = index * letterDelay;
							const letterProgress = interpolate(
								relativeFrame,
								[letterStartFrame, letterStartFrame + letterRevealDuration],
								[0, 1],
								{
									extrapolateRight: 'clamp',
									extrapolateLeft: 'clamp',
								}
							);
							
							return (
								<span
									key={`blue-${index}`}
									className="letter"
									style={{
										opacity: letterProgress,
										transform: `translateY(${(1 - letterProgress) * 20}px)`,
									}}
								>
									{letter === ' ' ? '\u00A0' : letter}
								</span>
							);
						})}
					</div>
				</div>

				{/* Main text layer */}
				<div className="title-text main-text">
					{LETTERS.map((letter, index) => {
						const letterStartFrame = index * letterDelay;
						const letterProgress = interpolate(
							relativeFrame,
							[letterStartFrame, letterStartFrame + letterRevealDuration],
							[0, 1],
							{
								extrapolateRight: 'clamp',
								extrapolateLeft: 'clamp',
							}
						);
						
						return (
							<span
								key={`main-${index}`}
								className="letter"
								style={{
									opacity: letterProgress,
									transform: `translateY(${(1 - letterProgress) * 20}px)`,
								}}
							>
								{letter === ' ' ? '\u00A0' : letter}
							</span>
						);
					})}
				</div>
			</div>

			{/* Subtitle */}
			<div
				className="subtitle"
				style={{
					opacity: subtitleProgress,
					filter: `blur(${subtitleBlur}px)`,
					transform: `translate(-50%, calc(-50% + ${subtitleYOffset}px))`,
				}}
			>
				Elite Builders. AI Agents. Automation Mastery.
			</div>

			{/* Tagline */}
			<div
				className="tagline"
				style={{
					opacity: taglineProgress,
					'--pulse-intensity': taglinePulseIntensity,
				} as React.CSSProperties}
			>
				Powered by Community
			</div>
		</AbsoluteFill>
	);
};
