import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-100 via-zinc-200 to-zinc-300 dark:from-black dark:via-zinc-900 dark:to-zinc-800 px-6 py-12">
      <main className="w-full max-w-5xl rounded-2xl bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl shadow-2xl border border-zinc-200 dark:border-zinc-800 p-12 flex flex-col items-center gap-12">

        {/* Header / Avatar */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-36 h-36">
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/20 shadow-lg p-1">
              <Image
                src="/portfolio.jpg"
                alt="Zakaria"
                fill
                className="object-cover rounded-full"
              />
            </div>
            <span className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 border-4 border-white rounded-full animate-pulse"></span>
          </div>

          <h1 className="text-4xl font-bold text-zinc-900 dark:text-white text-center">
            Hi, I'm Zakaria 👋
          </h1>
          <p className="max-w-xl text-center text-lg text-zinc-600 dark:text-zinc-400">
            I'm a <span className="font-semibold text-zinc-900 dark:text-white">Fullstack Developer</span> who builds modern web apps
            using React, Node.js, and TypeScript. I love crafting clean, scalable solutions with great user experience.
          </p>
        </div>

        {/* Skills with animated bars */}
        <div className="w-full">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white mb-4">Skills</h2>
          <div className="flex flex-col gap-3">
            {[
              { name: "React", percent: 60 },
              { name: "Next.js", percent: 50 },
              { name: "Node.js", percent: 50 },
              { name: "TypeScript", percent: 65 },
              { name: "Tailwind CSS", percent: 55 },
            ].map((skill) => (
              <div key={skill.name} className="w-full">
                <div className="flex justify-between mb-1">
                  <span className="text-zinc-700 dark:text-zinc-300 font-medium">{skill.name}</span>
                  <span className="text-zinc-500 dark:text-zinc-400">{skill.percent}%</span>
                </div>
                <div className="w-full bg-zinc-200 dark:bg-zinc-700 h-2 rounded-full">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.percent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience / Timeline */}
        <div className="w-full">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white mb-6 text-center">Experience</h2>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            {[
              {
                title: "Freelance Web Developer",
                period: "2022 - Present",
                desc: "Building fullstack web apps for clients and open-source projects.",
              },
              {
                title: "Frontend Developer Intern",
                period: "2021 - 2022",
                desc: "Worked on React and Next.js apps with a focus on responsive design.",
              },
            ].map((job, index) => (
              <div key={index} className="flex-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl p-6 shadow-md hover:shadow-xl transition">
                <h3 className="font-semibold text-zinc-900 dark:text-white mb-1">{job.title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-2">{job.period}</p>
                <p className="text-zinc-600 dark:text-zinc-300">{job.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link
            href="/contact"
            className="px-6 py-3 rounded-xl text-white bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg hover:shadow-xl hover:scale-105 transition"
          >
            Contact Me
          </Link>
          <Link
            href="/projects"
            className="px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            View Projects
          </Link>
        </div>

      </main>
    </div>
  );
}