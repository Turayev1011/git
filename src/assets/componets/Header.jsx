import React from "react";

export default function Hero() {
  return (
    <section className="text-center mt-16 px-6">
      <div className="bg-yellow-500 text-white text-sm py-2 px-4 mx-auto rounded-md w-fit mb-4">
        Free Courses ⭐ Sale Ends Soon, Get It Now →
      </div>

      <h1 className="text-4xl font-bold mb-4">
        <span className="text-yellow-500">Unlock</span> Your Creative Potential
      </h1>

      <p className="text-gray-600 text-lg max-w-xl mx-auto">
        with Online Design and Development Courses.<br />
        Learn from Industry Experts and Enhance Your Skills.
      </p>

      <div className="flex gap-4 justify-center mt-6">
        <button className="bg-yellow-500 text-white px-6 py-3 rounded-md">
          Explore Courses
        </button>
        <button className="border px-6 py-3 rounded-md">
          View Pricing
        </button>
      </div>
    </section>
  );
}

