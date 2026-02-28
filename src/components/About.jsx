import React from 'react';
import { assets } from '../assets/assets';

export const About = () => {
  return (
    <section id="About" className="py-16 px-6 md:px-20 bg-gray-100">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-gray-800 mb-4">
          About <span className="text-blue-600">Our Brand</span>
        </h1>
        <p className="text-gray-600 text-center text-base sm:text-lg md:text-xl leading-relaxed mb-10">
          Passionate About Properties, Dedicated to Your Vision.
        </p>

        {/* Main Row - Flex Container */}
        <div className="flex flex-wrap md:flex-nowrap gap-6 md:gap-8 items-start">
          {/* Image Section */}
          <div className="w-full md:w-1/3 flex justify-center">
            <img
              src={assets.brand_img}
              alt="Brand"
              className="w-64 sm:w-72 md:w-80 rounded-lg shadow-md object-cover"
            />
          </div>

          {/* Stats Section */}
          <div className="w-full md:w-1/3 grid grid-cols-2 gap-4">
            {[
              { count: '10+', label: 'Years of Excellence' },
              { count: '12+', label: 'Projects Completed' },
              { count: '20+', label: 'Mn. Sq. Ft. Delivered' },
              { count: '25+', label: 'Ongoing Projects' },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-4 text-center shadow-md"
              >
                <p className="text-2xl font-bold text-blue-600">{item.count}</p>
                <p className="text-sm text-gray-700 mt-1">{item.label}</p>
              </div>
            ))}
          </div>

          {/* Description Section */}
          <div className="w-full md:w-1/3">
            <div className="bg-white rounded-xl shadow-md p-5 text-gray-700 text-sm sm:text-base leading-relaxed text-justify">
              <h3 className="text-lg font-semibold mb-2 text-blue-700">
                What We Do
              </h3>
              <p>
                We deliver innovative, sustainable, and high-quality property
                solutions. With over a decade of experience, we have built homes
                and commercial spaces that exceed expectations. Our projects
                reflect a vision committed to excellence, trust, and transparency.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
