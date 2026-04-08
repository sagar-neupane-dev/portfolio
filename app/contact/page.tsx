"use client";
import { Github, Mail, Linkedin } from "lucide-react";
import Link from "next/link";
import { Nav } from "../components/nav";
import { Card } from "../components/card";

const socials = [
    {
        icon: <Linkedin size={20} />,
        href: "https://www.linkedin.com/in/sagar-neupane0/",
        label: "LinkedIn",
        handle: "@sagar-neupane0",
    },
    {
        icon: <Mail size={20} />,
        href: "mailto:neupanesagar2026@gmail.com",
        label: "Email",
        handle: "neupanesagar2026@gmail.com",
    },
    {
        icon: <Github size={20} />,
        href: "https://github.com/sagar-neupane-dev",
        label: "Github",
        handle: "@sagar-neupane-dev",
    },
];

export default function Example() {
    return (
        <>
            <Nav />
            <div className="container flex items-center justify-center min-h-screen px-4 mx-auto">
                <div className="grid w-full grid-cols-1 gap-8 mx-auto mt-32 sm:mt-0 sm:grid-cols-3 lg:gap-16">
                    {socials.map((s) => (
                        <Card key={s.label} className="h-64 md:h-80 lg:h-96 flex flex-col justify-center">
                            <Link
                                href={s.href}
                                target="_blank"
                                className="p-4 relative flex flex-col items-center gap-4 duration-700 group md:gap-6 md:py-16 lg:pb-32 md:p-12"
                            >
                                <span className="absolute w-px h-3/4 bg-gradient-to-b from-zinc-500 via-zinc-500/50 to-transparent" />
                                <span className="relative z-10 flex items-center justify-center w-12 h-12 text-sm duration-1000 border rounded-full text-zinc-200 group-hover:text-white group-hover:bg-zinc-900 border-zinc-500 bg-zinc-900 group-hover:border-zinc-200 drop-shadow-orange">
                                    {s.icon}
                                </span>
                                <div className="z-10 flex flex-col items-center">
                                    <span className="text-sm md:text-base lg:text-lg font-medium duration-150 text-zinc-200 group-hover:text-white font-display">
                                        {s.handle}
                                    </span>
                                    <span className="mt-2 text-xs md:text-sm text-center duration-1000 text-zinc-400 group-hover:text-zinc-200">
                                        {s.label}
                                    </span>
                                </div>
                            </Link>
                        </Card>
                    ))}
                </div>
            </div>
        </>
    );
}
