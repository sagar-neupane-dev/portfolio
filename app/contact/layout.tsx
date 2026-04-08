import Particles from "../components/particles";
import eact from 'react';

export default function EducationLayout({
	children,
}: { children: React.ReactNode }) {
	return (
		<div className="relative min-h-screen  ">
			{children}
            <Particles
        className="absolute inset-0 -z-10 animate-fade-in"
        quantity={10}
      />
		</div>
	);
}
