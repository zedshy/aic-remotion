import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import '../styles/neon-background.css';

interface Particle {
	id: number;
	x: number;
	y: number;
	size: number;
	speed: number;
	opacity: number;
}

export const NeonBackground: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();

	// Generate particles (static positions, animated via CSS)
	const particles: Particle[] = Array.from({length: 30}, (_, i) => ({
		id: i,
		x: Math.random() * 100,
		y: Math.random() * 100,
		size: Math.random() * 4 + 1,
		speed: Math.random() * 0.5 + 0.3,
		opacity: Math.random() * 0.6 + 0.2,
	}));

	// Grid animation - moves slowly
	const gridOffset = interpolate(
		frame,
		[0, durationInFrames * 2],
		[0, 60],
		{
			extrapolateRight: 'loop',
		}
	);

	// Light streaks animation - diagonal movement
	const streak1Offset = interpolate(
		frame,
		[0, durationInFrames * 2],
		[-100, 200],
		{
			extrapolateRight: 'loop',
		}
	);

	const streak2Offset = interpolate(
		frame,
		[0, durationInFrames * 1.5],
		[-150, 150],
		{
			extrapolateRight: 'loop',
		}
	);

	const streak3Offset = interpolate(
		frame,
		[0, durationInFrames * 2.5],
		[-200, 100],
		{
			extrapolateRight: 'loop',
		}
	);

	// Gradient glow pulse
	const glowIntensity = interpolate(
		frame,
		[0, durationInFrames / 2, durationInFrames],
		[0.3, 0.6, 0.3],
		{
			extrapolateRight: 'loop',
		}
	);

	return (
		<AbsoluteFill className="neon-background">
			{/* Base dark background */}
			<div className="background-base" />

			{/* Animated grid overlay */}
			<div
				className="grid-overlay"
				style={{
					backgroundPosition: `${gridOffset % 60}px ${gridOffset % 60}px`,
				}}
			/>

			{/* Neon gradient glow */}
			<div
				className="gradient-glow"
				style={{
					opacity: glowIntensity,
				}}
			/>

			{/* Light streaks - diagonal movement */}
			<div
				className="light-streak streak-1"
				style={{
					transform: `translate(${streak1Offset}%, ${streak1Offset * 0.5}%) rotate(45deg)`,
				}}
			/>
			<div
				className="light-streak streak-2"
				style={{
					transform: `translate(${streak2Offset * -0.7}%, ${streak2Offset * 0.8}%) rotate(-45deg)`,
				}}
			/>
			<div
				className="light-streak streak-3"
				style={{
					transform: `translate(${streak3Offset * 0.5}%, ${streak3Offset * -0.6}%) rotate(30deg)`,
				}}
			/>

			{/* Floating particles */}
			<div className="particles-container">
				{particles.map((particle) => (
					<div
						key={particle.id}
						className="particle"
						style={{
							left: `${particle.x}%`,
							top: `${particle.y}%`,
							width: `${particle.size}px`,
							height: `${particle.size}px`,
							opacity: particle.opacity,
							animationDelay: `${particle.id * 0.1}s`,
							animationDuration: `${3 + particle.speed * 2}s`,
						}}
					/>
				))}
			</div>
		</AbsoluteFill>
	);
};
