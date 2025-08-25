"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-blue-600 text-white">
      <h1 className="text-xl font-bold">ATS Resume Builder</h1>
      <div className="space-x-4">
        <a href="/">Home</a>
        <a href="/builder">Build Resume</a>
      </div>
    </nav>
  );
}
