import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import '../styles/neon-portal-ring.css';

interface NeonPortalRingProps {
	size?: number;
	thickness?: number;
	rotationSpeed?: number;
}

export const NeonPortalRing: React.FC<NeonPortalRingProps> = ({
	size = 600,
	thickness = 8,
	rotationSpeed = 1,
}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();

	// Rotation animation with spring-like easing
	const rotation = interpolate(
		frame,
		[0, durationInFrames],
		[0, 360 * rotationSpeed],
		{
			extrapolateRight: 'loop',
		}
	);

	// Bloom pulse animation (subtle breathing effect)
	const pulsePhase = (frame / 60) * Math.PI * 2; // 60 frames per cycle
	const pulseIntensity = 1 + Math.sin(pulsePhase) * 0.15;

	// Gradient rotation (faster than ring rotation)
	const gradientRotation = interpolate(
		frame,
		[0, durationInFrames * 0.5],
		[0, 360],
		{
			extrapolateRight: 'loop',
		}
	);

	return (
		<AbsoluteFill
			style={{
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
			}}
		>
			<div
				className="portal-ring-container"
				style={{
					width: size,
					height: size,
					transform: `rotate(${rotation}deg)`,
					'--pulse-intensity': pulseIntensity,
					'--gradient-rotation': `${gradientRotation}deg`,
				} as React.CSSProperties}
			>
				<svg
					width={size}
					height={size}
					viewBox={`0 0 ${size} ${size}`}
					className="portal-ring-svg"
				>
					<defs>
						<linearGradient
							id="portal-gradient"
							x1="0%"
							y1="0%"
							x2="100%"
							y2="100%"
							gradientTransform={`rotate(${gradientRotation} ${size / 2} ${size / 2})`}
						>
							<stop offset="0%" stopColor="#00ffff" stopOpacity="1" />
							<stop offset="25%" stopColor="#8a2be2" stopOpacity="1" />
							<stop offset="50%" stopColor="#ff00ff" stopOpacity="1" />
							<stop offset="75%" stopColor="#00ff00" stopOpacity="1" />
							<stop offset="100%" stopColor="#00ffff" stopOpacity="1" />
						</linearGradient>
						<filter id="portal-glow">
							<feGaussianBlur stdDeviation="4" result="coloredBlur" />
							<feMerge>
								<feMergeNode in="coloredBlur" />
								<feMergeNode in="SourceGraphic" />
							</feMerge>
						</filter>
						<filter id="portal-bloom">
							<feGaussianBlur stdDeviation="8" result="blur" />
							<feColorMatrix
								in="blur"
								mode="matrix"
								values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 3 0"
								result="coloredBlur"
							/>
							<feMerge>
								<feMergeNode in="coloredBlur" />
								<feMergeNode in="SourceGraphic" />
							</feMerge>
						</filter>
					</defs>
					<circle
						cx={size / 2}
						cy={size / 2}
						r={size / 2 - thickness / 2}
						fill="none"
						stroke="url(#portal-gradient)"
						strokeWidth={thickness}
						strokeLinecap="round"
						filter="url(#portal-bloom)"
						className="portal-ring"
					/>
					{/* Inner glow ring */}
					<circle
						cx={size / 2}
						cy={size / 2}
						r={size / 2 - thickness / 2}
						fill="none"
						stroke="url(#portal-gradient)"
						strokeWidth={thickness * 0.5}
						strokeLinecap="round"
						opacity={0.4}
						filter="url(#portal-glow)"
					/>
				</svg>
			</div>
		</AbsoluteFill>
	);
};
