"use client";

import { Card } from "../components/card";
import { Nav } from "../components/nav";
import Particles from "../components/particles";


const educationData = [
  {
    id: 1,
    title: "Bachelor's in Computer Science",
    institution: "Mahendra Multiple Campus",
    location: "Ghorahi 15 Dang, Nepal",
    year: "2020 - 2024",
  },
  {
    id: 2,
    title: "High School - Science Stream",
    institution: "Janajyoti Vidyamandir",
    location: "Ghorahi 15 Dang, Nepal",
    year: "2019 - 2022",
  },
  {
    id: 3,
    title: "School",
    institution: "Janajyoti Vidyamandir",
    location: "Ghorahi 15 Dang, Nepal",
    year: "2005 - 2019",
  },
];

const skillsData = [
  { id: 1, title: "Linux", description: "System administration, Bash scripting, Security." },
  { id: 2, title: "Cloud Computing", description: "AWS, Azure, GCP, Deployment strategies." },
  { id: 3, title: "DevOps", description: "CI/CD, Docker, Kubernetes, Automation." },
  { id: 4, title: "Cybersecurity", description: "Network security, Penetration testing, Hardening." },
  { id: 5, title: "AI & Machine Learning", description: "Model training, NLP, TensorFlow, PyTorch." },
  { id: 6, title: "Programming", description: "Python, JavaScript, TypeScript, Go, C++." },
];

export default function EducationPage() {
  return (
    <>
      <Nav />
     
      <div className="px-6 pt-20 mx-auto space-y-8 max-w-7xl lg:px-8 md:space-y-16 md:pt-24 lg:pt-32">
        <div className="pt-5 max-w-2xl mx-auto lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Education
          </h2>
          <p className="mt-4 text-zinc-400">Where I have studied.</p>
        </div>

        <div className="w-full h-px bg-zinc-800" />

        {/* Education Section */}
        <div className="container mx-auto p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {educationData.map((edu) => (
            <Card key={edu.id}>
              <div className="p-6 text-center">
                <h2 className="text-lg font-semibold">{edu.title}</h2>
                <p className="text-sm text-zinc-400">{edu.institution}</p>
                <p className="text-sm text-zinc-500">{edu.year}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="w-full h-px bg-zinc-800" />

        {/* Skills Section */}
        <div className="max-w-xl mx-auto lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Skills
          </h2>
          <p className="mt-4 text-zinc-400">What I have learned.</p>
        </div>

        <div className="container mx-auto p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((skill) => (
            <Card key={skill.id}>
              <div className="p-6 text-center">
                <h2 className="text-lg font-semibold">{skill.title}</h2>
                <p className="text-sm text-zinc-400">{skill.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
