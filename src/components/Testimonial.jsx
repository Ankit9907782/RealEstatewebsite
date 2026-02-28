import React from 'react'
import { assets, testimonialsData } from '../assets/assets'
export const Testimonial = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16 text-center" id='Testimonial'>
      <h1 className="text-4xl font-bold text-gray-800 mb-2">
        Customers <span className="text-blue-600">Testimonial</span>
      </h1>
      <p className="text-gray-600 mb-10">Real stories of the customers reviews</p>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
        {testimonialsData.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
          >
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
            />
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              {testimonial.name}
            </h2>
            <div className="flex justify-center mb-3">
              {Array.from({ length: testimonial.rating }, (_, i) => (
                <img
                  key={i}
                  src={assets.star_icon}
                  alt="star"
                  className="w-5 h-5 mx-0.5"
                />
              ))}
            </div>
            <p className="text-gray-600 text-sm">{testimonial.message}</p>
          </div>
        ))}
      </div>
    </div>

  )
}
