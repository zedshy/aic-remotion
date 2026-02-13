import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {NeonBackground} from '../components/NeonBackground';
import {NetworkOverlay} from '../components/NetworkOverlay';
import {NeonPortalRing} from '../components/NeonPortalRing';
import {FilmGrain} from '../components/FilmGrain';
import {Scanlines} from '../components/Scanlines';
import {LightSweep} from '../components/LightSweep';
import {ChromaticTitle} from '../components/ChromaticTitle';
import '../styles/premium-sequence.css';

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

const TITLE_TEXT = 'AI Automation Circle';
const SUBTITLE_TEXT = 'Elite Builders • AI Agents • Automation Mastery';
const TAGLINE_TEXT = 'Powered by Community';

export const PremiumSequence: React.FC = () => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();

	// Spring easing helper
	const springEase = (t: number): number => {
		return 1 - Math.exp(-t * 5) * Math.cos(t * 10);
	};

	// Background build with parallax (slow)
	const backgroundProgress = interpolate(
		frame,
		[BACKGROUND_BUILD_START, BACKGROUND_BUILD_START + BACKGROUND_BUILD_DURATION],
		[0, 1],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);
	const backgroundSpring = springEase(backgroundProgress);

	// Network overlay parallax (medium speed)
	const networkProgress = interpolate(
		frame,
		[BACKGROUND_BUILD_START, BACKGROUND_BUILD_START + BACKGROUND_BUILD_DURATION * 0.8],
		[0, 1],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);
	const networkSpring = springEase(networkProgress);

	// Portal ring parallax (fast)
	const ringProgress = interpolate(
		frame,
		[BACKGROUND_BUILD_START, BACKGROUND_BUILD_START + BACKGROUND_BUILD_DURATION * 0.6],
		[0, 1],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);
	const ringSpring = springEase(ringProgress);

	// Title reveal timing (2s-5s)
	const titleRelativeFrame = frame - TITLE_REVEAL_START;
	const isTitleActive = frame >= TITLE_REVEAL_START;

	// Title fade in with spring
	const titleProgress = interpolate(
		titleRelativeFrame,
		[0, 45],
		[0, 1],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);
	const titleSpring = springEase(titleProgress);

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
	const subtitleSpring = springEase(subtitleProgress);
	const subtitleYOffset = interpolate(
		subtitleSpring,
		[0, 1],
		[30, 0],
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
	const taglineSpring = springEase(taglineProgress);
	
	// Tagline glow pulse
	const taglinePulseIntensity = taglineSpring > 0 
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

	// Subtle glitch tick at the very end
	const glitchTick = frame >= FADE_OUT_START + FADE_OUT_DURATION - 3 
		? Math.random() > 0.95 ? 1 : 0 
		: 0;

	return (
		<AbsoluteFill className="premium-sequence-container">
			{/* Background layers with parallax */}
			<div
				style={{
					opacity: backgroundSpring,
					transform: `scale(${0.95 + backgroundSpring * 0.05})`,
				}}
			>
				<NeonBackground />
			</div>
			<div
				style={{
					opacity: networkSpring * 0.6,
					transform: `scale(${0.97 + networkSpring * 0.03})`,
				}}
			>
				<NetworkOverlay />
			</div>
			<div
				style={{
					opacity: ringSpring,
					transform: `scale(${0.9 + ringSpring * 0.1})`,
				}}
			>
				<NeonPortalRing size={600} thickness={8} rotationSpeed={0.5} />
			</div>

			{/* Film effects */}
			<FilmGrain />
			<Scanlines />

			{/* Title reveal (2s-5s) */}
			{isTitleActive && (
				<div
					className="premium-title-wrapper"
					style={{
						opacity: titleSpring * (1 - fadeOutProgress),
						transform: `translate(-50%, -50%) translateY(${(1 - titleSpring) * 20}px)`,
						filter: glitchTick > 0 ? 'hue-rotate(90deg)' : 'none',
					}}
				>
					<ChromaticTitle intensity={1.5}>
						<h1 className="premium-title">{TITLE_TEXT}</h1>
					</ChromaticTitle>
				</div>
			)}

			{/* Light sweep at 2.5s */}
			<LightSweep startFrame={75} duration={30} width={500} />

			{/* Subtitle (5s-7s) */}
			{frame >= SUBTITLE_START && (
				<div
					className="premium-subtitle"
					style={{
						opacity: subtitleSpring * (1 - fadeOutProgress),
						transform: `translate(-50%, -50%) translateY(${subtitleYOffset}px)`,
					}}
				>
					{SUBTITLE_TEXT}
				</div>
			)}

			{/* Tagline (7s-10s) */}
			{frame >= TAGLINE_START && (
				<div
					className="premium-tagline"
					style={{
						opacity: taglineSpring * (1 - fadeOutProgress),
						'--pulse-intensity': taglinePulseIntensity,
					} as React.CSSProperties}
				>
					{TAGLINE_TEXT}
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
