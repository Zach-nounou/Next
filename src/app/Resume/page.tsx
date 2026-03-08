import React from "react";

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-12">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Resume & CV 📄</h1>
        <p className="text-gray-400">
          A summary of my experience, skills, and education.
        </p>

        <button className="mt-6 bg-white text-black px-6 py-2 rounded-lg hover:bg-gray-200 transition">
          Download CV
        </button>
      </div>

      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* About */}
        <section className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-3">About Me</h2>
          <p className="text-gray-400">
            I'm Zakaria, a fullstack developer passionate about building
            modern web applications. I enjoy working with React, Node.js,
            and TypeScript to create scalable and user-friendly software.
          </p>
        </section>

        {/* Skills */}
        <section className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-4">Skills</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-gray-300">
            <span className="bg-gray-800 px-3 py-1 rounded-md">React</span>
            <span className="bg-gray-800 px-3 py-1 rounded-md">Next.js</span>
            <span className="bg-gray-800 px-3 py-1 rounded-md">Node.js</span>
            <span className="bg-gray-800 px-3 py-1 rounded-md">TypeScript</span>
            <span className="bg-gray-800 px-3 py-1 rounded-md">MongoDB</span>
            <span className="bg-gray-800 px-3 py-1 rounded-md">Tailwind CSS</span>
          </div>
        </section>

        {/* Experience */}
        <section className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-4">Experience</h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold">Fullstack Developer</h3>
              <p className="text-gray-400 text-sm">
                Freelance • 2024 - Present
              </p>
              <p className="text-gray-400">
                Building modern web applications and APIs using React,
                Node.js, and TypeScript.
              </p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-4">Education</h2>

          <div>
            <h3 className="font-semibold">Computer Science</h3>
            <p className="text-gray-400 text-sm">
              University / Self-Taught Developer
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}