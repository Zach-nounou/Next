import Image from "next/image";
import Link from "next/link";

export default function Home({ isActive = true }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-100 via-zinc-200 to-zinc-300 dark:from-black dark:via-zinc-900 dark:to-zinc-800 px-6">
      <main className="w-full max-w-4xl rounded-2xl bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl shadow-2xl border border-zinc-200 dark:border-zinc-800 p-12 flex flex-col items-center text-center gap-8">
        {/* Profile Imag
        e */}
        <div className="relative w-32 h-32">
          {/* Image container with border and padding */}
          <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/20 shadow-lg p-1">
            <Image
              src="/portfolio.jpg"
              alt="Zakaria"
              fill
              className="object-cover rounded-full"
            />
          </div>

          {/* Notification style dot */}
          <span className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 border-4 border-white rounded-full animate-pulse"></span>
        </div>{" "}
        {/* Intro */}
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Hi, I'm Zakaria 👋
          </h1>

          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-xl">
            I'm a{" "}
            <span className="font-semibold text-zinc-900 dark:text-white">
              Fullstack Developer
            </span>{" "}
            who builds modern web applications using React, Node.js, and
            TypeScript. I enjoy creating fast, scalable, and user-friendly
            digital experiences.
          </p>
        </div>
        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/projects"
            className="px-6 py-3 rounded-xl text-white bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg hover:shadow-xl hover:scale-105 transition"
          >
            View My Projects 🚀
          </Link>

          <Link
            href="/contact"
            className="px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
          >
            Contact Me
          </Link>
        </div>
        {/* Tech Stack */}
        <div className="flex gap-3 flex-wrap justify-center mt-4 text-sm">
          <span className="px-3 py-1 rounded-md bg-zinc-200 dark:bg-zinc-800">
            React
          </span>
          <span className="px-3 py-1 rounded-md bg-zinc-200 dark:bg-zinc-800">
            Next.js
          </span>
          <span className="px-3 py-1 rounded-md bg-zinc-200 dark:bg-zinc-800">
            Node.js
          </span>
          <span className="px-3 py-1 rounded-md bg-zinc-200 dark:bg-zinc-800">
            TypeScript
          </span>
          <span className="px-3 py-1 rounded-md bg-zinc-200 dark:bg-zinc-800">
            Tailwind
          </span>
        </div>
      </main>
    </div>
  );
}
