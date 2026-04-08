import Particles from "../components/particles";
import React from 'react';

export default function ProjectLayout({
	children,
}: { children: React.ReactNode }) {
	return (
		<div className="relative min-h-screen ">
			{children}
            <Particles
        className="absolute inset-0 -z-10 animate-fade-in"
        quantity={10}
      />
		</div>
	);
}
