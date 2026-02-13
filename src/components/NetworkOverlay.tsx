import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import '../styles/network-overlay.css';

interface Node {
	id: number;
	x: number;
	y: number;
	connections: number[];
}

interface Connection {
	from: Node;
	to: Node;
	id: string;
}

// Generate stable network structure
const generateNetwork = (width: number, height: number): {nodes: Node[]; connections: Connection[]} => {
	const nodeCount = 25;
	const nodeList: Node[] = [];
	
	// Use seeded random for consistency (simple seed based on dimensions)
	const seed = width * height;
	const random = (offset: number) => {
		const x = Math.sin(seed + offset) * 10000;
		return x - Math.floor(x);
	};
	
	for (let i = 0; i < nodeCount; i++) {
		nodeList.push({
			id: i,
			x: random(i) * width,
			y: random(i + 100) * height,
			connections: [],
		});
	}

	// Create connections between nearby nodes
	nodeList.forEach((node, i) => {
		const connections: number[] = [];
		nodeList.forEach((otherNode, j) => {
			if (i !== j) {
				const distance = Math.sqrt(
					Math.pow(node.x - otherNode.x, 2) + Math.pow(node.y - otherNode.y, 2)
				);
				// Connect nodes within a certain distance with probability
				if (distance < 300 && random(i * 1000 + j) > 0.7) {
					connections.push(j);
				}
			}
		});
		node.connections = connections;
	});

	// Generate connections list
	const connList: Connection[] = [];
	const added = new Set<string>();

	nodeList.forEach((node) => {
		node.connections.forEach((targetId) => {
			const target = nodeList[targetId];
			const connId = `${Math.min(node.id, targetId)}-${Math.max(node.id, targetId)}`;
			
			if (!added.has(connId)) {
				added.add(connId);
				connList.push({
					from: node,
					to: target,
					id: connId,
				});
			}
		});
	});

	return {nodes: nodeList, connections: connList};
};

export const NetworkOverlay: React.FC = () => {
	const frame = useCurrentFrame();
	const {durationInFrames, width, height} = useVideoConfig();

	// Generate stable network structure
	const {nodes, connections} = React.useMemo(
		() => generateNetwork(width, height),
		[width, height]
	);

	// Animate node positions with subtle movement
	const nodeMovement = interpolate(
		frame,
		[0, durationInFrames],
		[0, Math.PI * 2],
		{
			extrapolateRight: 'loop',
		}
	);

	// Animate connection pulses
	const connectionPulse = interpolate(
		frame,
		[0, 60],
		[0, 1],
		{
			extrapolateRight: 'loop',
		}
	);

	// Animate line drawing effect
	const lineDrawProgress = interpolate(
		frame,
		[0, durationInFrames * 0.5],
		[0, 1],
		{
			extrapolateRight: 'loop',
		}
	);

	return (
		<AbsoluteFill className="network-overlay">
			<svg className="network-svg" width={width} height={height}>
				{/* Animated connections */}
				{connections.map((connection, index) => {
					const {from, to, id} = connection;
					
					// Add subtle movement to node positions
					const fromX = from.x + Math.sin(nodeMovement + index * 0.5) * 3;
					const fromY = from.y + Math.cos(nodeMovement + index * 0.3) * 3;
					const toX = to.x + Math.sin(nodeMovement + index * 0.7) * 3;
					const toY = to.y + Math.cos(nodeMovement + index * 0.4) * 3;

					// Animate line drawing with delay per connection
					const delay = (index / connections.length) * 0.5;
					const drawProgress = Math.max(0, Math.min(1, (lineDrawProgress - delay) / 0.3));
					
					// Pulse effect
					const pulseOpacity = 0.15 + Math.sin(connectionPulse * Math.PI * 2 + index) * 0.1;

					return (
						<line
							key={id}
							x1={fromX}
							y1={fromY}
							x2={toX + (toX - fromX) * (1 - drawProgress)}
							y2={toY + (toY - fromY) * (1 - drawProgress)}
							className="network-line"
							style={{
								opacity: pulseOpacity * drawProgress,
							}}
						/>
					);
				})}

				{/* Animated nodes */}
				{nodes.map((node, index) => {
					const nodeX = node.x + Math.sin(nodeMovement + index * 0.5) * 3;
					const nodeY = node.y + Math.cos(nodeMovement + index * 0.3) * 3;
					
					// Pulse effect for nodes
					const nodePulse = 0.4 + Math.sin(connectionPulse * Math.PI * 2 + index * 0.7) * 0.3;

					return (
						<g key={node.id}>
							{/* Outer glow */}
							<circle
								cx={nodeX}
								cy={nodeY}
								r={4}
								className="node-glow"
								style={{
									opacity: nodePulse * 0.3,
								}}
							/>
							{/* Main node */}
							<circle
								cx={nodeX}
								cy={nodeY}
								r={2}
								className="node"
								style={{
									opacity: nodePulse * 0.6,
								}}
							/>
						</g>
					);
				})}
			</svg>
		</AbsoluteFill>
	);
};
