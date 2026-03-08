import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={'antialiased flex flex-col min-h-screen'}
      >
        <header className="fixed top-0 left-0 right-0 z-50">
          <nav className="bg-gray-900 text-white px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Portfolio</h1>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/projects">My Projects</Link>
          <Link href="/Resume">Resume</Link>

        </div>
          </nav>
        </header>
        <main className="mt-24 flex-grow">
          {children}
        </main>
        <footer className="bg-gray-800 text-gray-300 py-8 mt-12 w-full">
          <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold mb-4">Portfolio</h3>
            <p className="text-sm">Building amazing digital experiences</p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="text-sm space-y-2">
          <li><a href="/" className="hover:text-white">Home</a></li>
          <li><a href="/projects" className="hover:text-white">Projects</a></li>
          <li><a href="#about" className="hover:text-white">About</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Connect</h3>
            <ul className="text-sm space-y-2">
          <li><a href="#" className="hover:text-white">LinkedIn</a></li>
          <li><a href="#" className="hover:text-white">GitHub</a></li>
          <li><a href="#" className="hover:text-white">Email</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-sm">
          <p>&copy; 2024 Your Name. All rights reserved.</p>
        </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
