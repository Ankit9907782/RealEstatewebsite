import React, { useState } from 'react'
import { projectsData, assets } from '../assets/assets'


export const Pagination = () => {
  const [state, setState] = useState(0);
  const imagePerPage = 4;
  // const totalPage = Math.ceil(projectsData.length / imagePerPage);
  // const currentPage = state * imagePerPage;
  const now = projectsData.slice(state, state + imagePerPage);

  const handleLeft = () => {
    setState((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const handleRight = () => {
    setState((prev) => (prev + imagePerPage < projectsData.length ? prev + 1 : prev));
  };

  return (
    <div className="px-4 py-10 sm:px-6 md:px-10 lg:px-20 xl:px-40">
      {/* Image Grid */}
      <div className="flex flex-wrap justify-center gap-4">
        {now.map((project, index) => (
          <div
            key={index}
            className="w-full sm:w-[45%] md:w-[22%] bg-white rounded-lg shadow hover:shadow-lg transition duration-300 ease-in-out flex flex-col"
          >
            <img
              src={project.image}
              alt=""
              className="w-full h-70 object-cover rounded-t-lg"
            />
            <div className="flex-grow flex items-end">
              <h3 className="text-md font-semibold text-gray-800 text-center w-full p-2">
                {project.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="w-full mt-6 flex justify-between items-center">
        <button
          onClick={handleLeft}
          className="bg-gray-200 p-3 rounded hover:bg-gray-500 transition"
        >
          <img src={assets.left_arrow} alt="left arrow" className="w-5 h-5" />
        </button>

        <button
          onClick={handleRight}
          className="bg-gray-200 p-3 rounded hover:bg-gray-500 transition"
        >
          <img src={assets.right_arrow} alt="right arrow" className="w-5 h-5" />
        </button>
      </div>
    </div>

  );
};


