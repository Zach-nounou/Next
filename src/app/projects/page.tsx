import React from "react";

export default function Page() {
  const projects = [
    {
      title: "Portfolio Website",
      description:
        "A personal developer portfolio built with Next.js and Tailwind CSS.",
      tech: "Next.js • Tailwind • TypeScript",
    },
    {
      title: "Task Manager App",
      description:
        "A fullstack task management application with authentication and CRUD features.",
      tech: "React • Node.js • MongoDB",
    },
    {
      title: "E-commerce Store",
      description:
        "An online store with product pages, cart system, and checkout functionality.",
      tech: "Next.js • Stripe • PostgreSQL",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-12">
      
      {/* Header */}
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">My Projects 🚀</h1>
        <p className="text-gray-400">
          Here are some of the projects I've worked on.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="max-w-5xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-600 transition"
          >
            <h2 className="text-xl font-semibold mb-2">{project.title}</h2>

            <p className="text-gray-400 mb-4">{project.description}</p>

            <p className="text-sm text-gray-500 mb-4">{project.tech}</p>

            <div className="flex gap-3">
              <button className="bg-white text-black px-4 py-1.5 rounded-md text-sm hover:bg-gray-200">
                Live Demo
              </button>

              <button className="border border-gray-600 px-4 py-1.5 rounded-md text-sm hover:bg-gray-800">
                GitHub
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}