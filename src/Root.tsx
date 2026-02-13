import {Composition} from 'remotion';
import {IntroComposition} from './scenes/IntroComposition';
import {TitleReveal} from './scenes/TitleReveal';
import {MainSequence} from './scenes/MainSequence';
import {PremiumSequence} from './scenes/PremiumSequence';

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="Intro"
				component={IntroComposition}
				durationInFrames={300}
				fps={30}
				width={1920}
				height={1080}
				defaultProps={{}}
			/>
			<Composition
				id="TitleReveal"
				component={TitleReveal}
				durationInFrames={210}
				fps={30}
				width={1920}
				height={1080}
				defaultProps={{
					startFrame: 0,
					durationInFrames: 210,
				}}
			/>
			<Composition
				id="MainSequence"
				component={MainSequence}
				durationInFrames={300}
				fps={30}
				width={1920}
				height={1080}
				defaultProps={{}}
			/>
			<Composition
				id="PremiumSequence"
				component={PremiumSequence}
				durationInFrames={300}
				fps={30}
				width={1920}
				height={1080}
				defaultProps={{}}
			/>
		</>
	);
};
