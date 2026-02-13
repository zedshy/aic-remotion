import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import '../styles/light-sweep.css';

interface LightSweepProps {
	startFrame?: number;
	duration?: number;
	width?: number;
}

export const LightSweep: React.FC<LightSweepProps> = ({
	startFrame = 75, // 2.5s at 30fps
	duration = 30, // 1 second
	width = 400,
}) => {
	const frame = useCurrentFrame();
	const {width: videoWidth} = useVideoConfig();

	const progress = interpolate(
		frame,
		[startFrame, startFrame + duration],
		[0, 1],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);

	const xPosition = interpolate(
		progress,
		[0, 1],
		[-width, videoWidth + width],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);

	const opacity = interpolate(
		progress,
		[0, 0.3, 0.7, 1],
		[0, 0.8, 0.8, 0],
		{
			extrapolateRight: 'clamp',
			extrapolateLeft: 'clamp',
		}
	);

	if (progress === 0) {
		return null;
	}

	return (
		<AbsoluteFill className="light-sweep-container">
			<div
				className="light-sweep"
				style={{
					left: `${xPosition}px`,
					width: `${width}px`,
					opacity,
				}}
			/>
		</AbsoluteFill>
	);
};
