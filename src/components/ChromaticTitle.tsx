import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import '../styles/chromatic-title.css';

interface ChromaticTitleProps {
	children: React.ReactNode;
	intensity?: number;
}

export const ChromaticTitle: React.FC<ChromaticTitleProps> = ({
	children,
	intensity = 2,
}) => {
	const frame = useCurrentFrame();

	// Subtle chromatic aberration animation
	const aberrationOffset = interpolate(
		frame,
		[0, 60],
		[0, intensity],
		{
			extrapolateRight: 'loop',
		}
	);

	const childrenElement = React.isValidElement(children) ? children : <div>{children}</div>;

	return (
		<div className="chromatic-title-wrapper">
			{/* Red channel */}
			<div
				className="chromatic-layer chromatic-red"
				style={{
					transform: `translateX(${-aberrationOffset}px)`,
				}}
			>
				{React.cloneElement(childrenElement)}
			</div>
			{/* Green channel */}
			<div
				className="chromatic-layer chromatic-green"
				style={{
					transform: `translateX(0px)`,
				}}
			>
				{React.cloneElement(childrenElement)}
			</div>
			{/* Blue channel */}
			<div
				className="chromatic-layer chromatic-blue"
				style={{
					transform: `translateX(${aberrationOffset}px)`,
				}}
			>
				{React.cloneElement(childrenElement)}
			</div>
			{/* Main content */}
			<div className="chromatic-main">
				{children}
			</div>
		</div>
	);
};
