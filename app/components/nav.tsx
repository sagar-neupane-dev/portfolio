"use client";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";

export const Nav: React.FC = () => {
    const ref = useRef<HTMLElement>(null);
    const [isIntersecting, setIntersecting] = useState(true);
    const [prevScrollPos, setPrevScrollPos] = useState(0);

    useEffect(() => {
        if (!ref.current) return;

        const handleScroll = () => {
            const currentScrollPos = window.pageYOffset;
            const isScrollingDown = currentScrollPos > prevScrollPos;

            setIntersecting(!isScrollingDown);
            setPrevScrollPos(currentScrollPos);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, [prevScrollPos]);

    return (
        <header ref={ref}>
            <div
                className={`fixed inset-x-0 top-0 z-50 backdrop-blur  duration-200 border-b  ${
                    isIntersecting
                        ? "bg-zinc-900/0 border-transparent"
                        : "bg-zinc-900/500  border-zinc-800 "
                }`}
            >
                <div className="container flex items-center justify-center p-10 mx-auto w-full ">
                
                    <div className="container flex items-center justify-center gap-8">
                    
                    <Link
                        href="/"
                        className="flex container  items-left justify-start duration-200 text-zinc-300 hover:text-zinc-100"
                    >
                        <ArrowLeft className="w-6 h-6 " />
                    </Link>


                    <Link
                            href="/"
                            className="duration-200 text-zinc-400 hover:text-zinc-100"
                        >
                            Home
                        </Link>
                        <Link
                            href="/projects"
                            className="duration-200 text-zinc-400 hover:text-zinc-100"
                        >
                            Projects
                        </Link>
                        <Link
                            href="/contact"
                            className="duration-200 text-zinc-400 hover:text-zinc-100"
                        >
                            Contact
                        </Link>

                        <Link
                            href="/Education"
                            className="duration-200 text-zinc-400 hover:text-zinc-100"
                        >
                            Education
                        </Link>
                
                        
                    </div>


                </div>
            </div>
        </header>
    );
};
