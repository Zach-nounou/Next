import React from "react";

export default function Page() {
  const posts = [
    {
      title: "Getting Started with React",
      desc: "Learn the basics of React and how to build your first component.",
      date: "March 2026",
    },
    {
      title: "Building APIs with Node.js",
      desc: "A guide to creating scalable backend APIs using Node.js and Express.",
      date: "February 2026",
    },
    {
      title: "Why TypeScript Improves Your Code",
      desc: "Discover how TypeScript helps you write safer and more maintainable code.",
      date: "January 2026",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-12">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">My Blog ✍️</h1>
        <p className="text-gray-400">
          Thoughts, tutorials, and experiences about web development.
        </p>
      </div>

      {/* Blog Posts */}
      <div className="max-w-4xl mx-auto grid gap-6 md:grid-cols-2">
        {posts.map((post, index) => (
          <div
            key={index}
            className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-600 transition"
          >
            <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
            <p className="text-gray-400 mb-4">{post.desc}</p>
            <span className="text-sm text-gray-500">{post.date}</span>
          </div>
        ))}
      </div>

    </div>
  );
}