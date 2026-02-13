/**
 * Spring easing function for smooth, natural motion
 * Based on a damped spring oscillator
 */
export const spring = (
	frame: number,
	startFrame: number,
	duration: number,
	options: {
		damping?: number;
		stiffness?: number;
		mass?: number;
	}
): number => {
	const {damping = 0.8, stiffness = 0.1, mass = 1} = options;
	
	const progress = Math.max(0, Math.min(1, (frame - startFrame) / duration));
	
	if (progress === 0) return 0;
	if (progress === 1) return 1;
	
	// Spring physics simulation
	const w = Math.sqrt(stiffness / mass);
	const zeta = damping / (2 * Math.sqrt(stiffness * mass));
	
	if (zeta < 1) {
		// Underdamped
		const wd = w * Math.sqrt(1 - zeta * zeta);
		const A = 1;
		const B = zeta * w / wd;
		const t = progress * duration;
		return 1 - (A * Math.exp(-zeta * w * t) * Math.cos(wd * t) + 
		            B * Math.exp(-zeta * w * t) * Math.sin(wd * t));
	} else {
		// Overdamped or critically damped
		return 1 - Math.exp(-progress * 5);
	}
};

/**
 * Simplified spring easing using exponential decay
 */
export const springEase = (t: number): number => {
	return 1 - Math.exp(-t * 5) * Math.cos(t * 10);
};
