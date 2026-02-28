import React from 'react';

export const Projects = () => {
  return (
    <section id="Projects" className="bg-white py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Projects <span className="text-blue-600">Completed</span>
        </h1>

        {/* Subheading / Description */}
        <p className="text-gray-600 text-base sm:text-lg md:text-xl leading-relaxed">
          Crafting Spaces, Building Legacies — Explore Our Portfolio
        </p>
      </div>
    </section>
  );
};

