"use client";

import React, { useEffect, useState } from "react";
import { Nav } from "../components/nav";

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  language: string;
}

const Page = () => {
  const [projects, setProjects] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://api.github.com/users/OriginalAssFace/repos")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`GitHub API Error: ${res.status} - ${res.statusText}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("GitHub Repos:", data); // Debugging log
        if (Array.isArray(data)) {
          setProjects(data);
        } else {
          throw new Error("Unexpected API response");
        }
      })
      .catch((err) => {
        console.error("Error fetching GitHub repos:", err);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Nav />
      <div className="px-6 pt-20 mx-auto space-y-8 max-w-7xl lg:px-8 md:space-y-16 md:pt-24 lg:pt-32">
        <div className="pt-5 max-w-2xl mx-auto lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Projects
          </h2>
          <p className="mt-4 text-zinc-400">
            Some of the projects are from work and some are on my own time.
          </p>
        </div>
        <div className="w-full h-px bg-zinc-800" />

        {loading ? (
          <p className="text-center text-zinc-400">Loading projects...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : (
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.length > 0 ? (
              projects.map((repo, index) => (
                <div
                  key={repo.id}
                  className="h-full p-6 border border-zinc-600 rounded-xl bg-zinc-900 hover:bg-zinc-800 transition-opacity duration-700 opacity-0 animate-fade-in"
                  style={{
                    animationDelay: `${index * 0.2}s`,
                    animationFillMode: "forwards",
                  }}
                >
                  <h2 className="text-lg font-semibold text-zinc-100">
                    {repo.name}
                  </h2>
                  <p className="text-sm text-zinc-400">
                    {repo.description || "No description available"}
                  </p>
                  <p className="text-sm text-zinc-500">
                    Language: {repo.language || "Unknown"}
                  </p>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline"
                  >
                    View on GitHub
                  </a>
                </div>
              ))
            ) : (
              <p className="text-center text-zinc-400">No projects found.</p>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Page;
