import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {NeonBackground} from '../components/NeonBackground';
import {NetworkOverlay} from '../components/NetworkOverlay';
import '../styles/title-reveal.css';

const TITLE_TEXT = 'AI AUTOMATION CIRCLE';
const LETTERS = TITLE_TEXT.split('');

// Timing constants (in frames at 30fps)
const BACKGROUND_BUILD_START = 0; // 0s
const BACKGROUND_BUILD_DURATION = 60; // 2s
const TITLE_REVEAL_START = 60; // 2s
const TITLE_REVEAL_DURATION = 90; // 3s (2s-5s)
const SUBTITLE_START = 150; // 5s
const SUBTITLE_DURATION = 60; // 2s (5s-7s)
const TAGLINE_START = 210; // 7s
const TAGLINE_DURATION = 90; // 3s (7s-10s)
const FADE_OUT_START = 270; // 9s
const FADE_OUT_DURATION = 30; // 1s (9s-10s)

export const MainSequence: React.FC = () => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();

	// Background build animation (0s-2s)
	const backgroundProgress = interpolate(
		frame,
		[BACKGROUND_BUILD_START, BACKGROUND_BUILD_START + BACKGROUND_BUILD_DURATION],
		[0, 1],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);

	// Title reveal timing (2s-5s)
	const titleRelativeFrame = frame - TITLE_REVEAL_START;
	const isTitleActive = frame >= TITLE_REVEAL_START && frame < TITLE_REVEAL_START + TITLE_REVEAL_DURATION;

	// Glitch effect during first 1 second of title (30 frames)
	const glitchDuration = 30;
	const glitchProgress = interpolate(
		titleRelativeFrame,
		[0, glitchDuration],
		[1, 0],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);

	// Title fade in
	const titleFadeInDuration = 15;
	const titleFadeInOpacity = interpolate(
		titleRelativeFrame,
		[0, titleFadeInDuration],
		[0, 1],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);

	// Letter reveal: letters appear one by one
	const totalRevealFrames = 45;
	const letterDelay = totalRevealFrames / LETTERS.length;
	const letterRevealDuration = 10;

	// Title glow pulse after full reveal
	const titlePulseStartFrame = TITLE_REVEAL_DURATION * 0.6;
	const titlePulseIntensity = interpolate(
		titleRelativeFrame,
		[titlePulseStartFrame, TITLE_REVEAL_DURATION],
		[1, 1.3],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);

	// Flicker effect
	const flickerIntensity = Math.sin(titleRelativeFrame * 0.3) * 0.05 + 1;

	// Subtitle animation (5s-7s)
	const subtitleRelativeFrame = frame - SUBTITLE_START;
	const subtitleProgress = interpolate(
		subtitleRelativeFrame,
		[0, SUBTITLE_DURATION],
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

	// Tagline animation (7s-10s)
	const taglineRelativeFrame = frame - TAGLINE_START;
	const taglineProgress = interpolate(
		taglineRelativeFrame,
		[0, TAGLINE_DURATION],
		[0, 1],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);
	
	// Tagline glow pulse (continuous after appearance)
	const taglinePulseIntensity = taglineProgress > 0 
		? 1 + Math.sin(taglineRelativeFrame * 0.2) * 0.2
		: 0;

	// Fade to black at end (9s-10s)
	const fadeOutProgress = interpolate(
		frame,
		[FADE_OUT_START, FADE_OUT_START + FADE_OUT_DURATION],
		[0, 1],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);

	return (
		<AbsoluteFill className="main-sequence-container">
			{/* Background layers */}
			<div
				style={{
					opacity: backgroundProgress,
				}}
			>
				<NeonBackground />
			</div>
			<div
				style={{
					opacity: backgroundProgress * 0.8,
				}}
			>
				<NetworkOverlay />
			</div>

			{/* Title reveal (2s-5s) */}
			{isTitleActive && (
				<div
					className="title-wrapper"
					style={{
						position: 'absolute',
						top: '50%',
						left: '50%',
						transform: 'translate(-50%, -50%)',
						opacity: titleFadeInOpacity * flickerIntensity * (1 - fadeOutProgress),
						'--glitch-intensity': glitchProgress,
						'--pulse-intensity': titlePulseIntensity,
					} as React.CSSProperties}
				>
					{/* RGB Glitch Split Layers */}
					<div className="glitch-layer glitch-red">
						<div className="title-text">
							{LETTERS.map((letter, index) => {
								const letterStartFrame = index * letterDelay;
								const letterProgress = interpolate(
									titleRelativeFrame,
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
									titleRelativeFrame,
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
									titleRelativeFrame,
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
								titleRelativeFrame,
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
			)}

			{/* Subtitle (5s-7s) */}
			{frame >= SUBTITLE_START && (
				<div
					className="subtitle"
					style={{
						opacity: subtitleProgress * (1 - fadeOutProgress),
						filter: `blur(${subtitleBlur}px)`,
						transform: `translate(-50%, calc(-50% + ${subtitleYOffset}px))`,
					}}
				>
					Elite Builders. AI Agents. Automation Mastery.
				</div>
			)}

			{/* Tagline (7s-10s) */}
			{frame >= TAGLINE_START && (
				<div
					className="tagline"
					style={{
						opacity: taglineProgress * (1 - fadeOutProgress),
						'--pulse-intensity': taglinePulseIntensity,
					} as React.CSSProperties}
				>
					Powered by Community
				</div>
			)}

			{/* Fade to black overlay */}
			<div
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					width: '100%',
					height: '100%',
					background: '#000000',
					opacity: fadeOutProgress,
					zIndex: 1000,
					pointerEvents: 'none',
				}}
			/>
		</AbsoluteFill>
	);
};
