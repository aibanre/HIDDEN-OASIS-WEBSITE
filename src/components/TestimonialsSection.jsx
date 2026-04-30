import React, { useState } from 'react'

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Shan E.",
      text: "Would recommend Hidden Oasis to other travelers. Friendly and accommodating staff. Clean and big room. Masarap na foods and coffee. Not too expensive pa."
    },
    {
      id: 2,
      name: "Maria S.",
      text: "Amazing experience at Hidden Oasis! The staff was very welcoming and the facilities are top-notch. Great place to relax and unwind. Highly recommended!"
    },
    {
      id: 3,
      name: "John D.",
      text: "Wonderful stay at Hidden Oasis. Beautiful surroundings, excellent service, and delicious food. Will definitely come back again soon!"
    }
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <div className="w-full bg-gray-900 py-12 sm:py-14 md:py-16 px-4 sm:px-8 md:px-16" style={{ backgroundColor: '#1a1a1a' }}>
      <h1 className="text-3xl sm:text-4xl md:text-4xl font-light text-white mb-8 sm:mb-10 md:mb-12 tracking-widest" style={{ fontFamily: 'Aboreto' }}>TESTIMONIALS</h1>

      <div className="max-w-5xl mx-auto relative">
        {/* Opening Quote - Top Left */}
        <div className="absolute -left-2 -top-4 sm:-left-4 sm:-top-6 text-5xl sm:text-6xl md:text-7xl text-gray-600 font-light" style={{ fontFamily: 'Aboreto' }}>&#34;</div>

        <div className="flex flex-col items-center text-center">
          {/* Testimonial Content */}
          <div className="flex flex-col items-center text-center flex-1 px-4 sm:px-8 md:px-20">
            <h3 className="text-2xl sm:text-2xl md:text-3xl text-white font-light mb-4 sm:mb-5 md:mb-6" style={{ fontFamily: 'Aboreto' }}>{testimonials[currentIndex].name}</h3>
            <p className="text-white text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-2xl" style={{ fontFamily: 'Aboreto' }}>
              {testimonials[currentIndex].text}
            </p>
          </div>
        </div>

        {/* Closing Quote - Bottom Right */}
        <div className="absolute -right-2 -bottom-4 sm:-right-4 sm:-bottom-6 text-5xl sm:text-6xl md:text-7xl text-gray-600 font-light" style={{ fontFamily: 'Aboreto' }}>&#34;</div>

        {/* Pagination Dots */}
        <div className="flex justify-center items-center gap-3 sm:gap-4 mt-10 sm:mt-11 md:mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all ${
                index === currentIndex ? 'bg-white' : 'bg-gray-600'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default TestimonialsSection;
