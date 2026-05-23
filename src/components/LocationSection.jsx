import React from 'react'

const LocationSection = () => {
  return (
    <div id="location" className="w-full bg-gray-100 py-12 sm:py-16 md:py-24 px-4 sm:px-8 md:px-20" style={{ backgroundColor: '#f5f5f5' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
          {/* Left Side - Image */}
          <div className="rounded-3xl overflow-hidden h-64 sm:h-80 md:h-full">
            <img
              src="./image.png"
              alt="Hidden Oasis Resort"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Side - Info */}
          <div className="flex flex-col h-full">
            <h1 className="text-4xl sm:text-5xl md:text-5xl font-bold text-gray-800 mb-4 md:mb-6" style={{ color: '#2d5f5f' }}>
              How to Get There
            </h1>

            {/* Address */}
            <div className="flex gap-2 mb-3 md:mb-4">
              <i className="fas fa-map-marker-alt text-gray-700 flex-shrink-0 text-xl sm:text-2xl"></i>
              <div>
                <p className="text-gray-700 text-sm sm:text-base md:text-lg">Maranjita St. Paz Village, Gingoog City, Philippines, 9014</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-2 mb-3 md:mb-4">
              <i className="fas fa-phone text-gray-700 flex-shrink-0 text-xl sm:text-2xl"></i>
              <div>
                <p className="text-gray-700 text-sm sm:text-base md:text-lg">(088) 859 0203</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-2 mb-5 md:mb-6">
              <i className="fas fa-envelope text-gray-700 flex-shrink-0 text-xl sm:text-2xl"></i>
              <div>
                <p className="text-gray-700 text-sm sm:text-base md:text-lg">hiddenoasisresort@gmail.com</p>
              </div>
            </div>

            {/* Map Embed */}
            <div className="rounded-2xl overflow-hidden flex-1 min-h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3942.609952919754!2d125.09536597477815!3d8.822663491230697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33002f007d2e71c1%3A0xba2bd6476239da20!2sHidden%20Oasis%20Resort!5e0!3m2!1sen!2sph!4v1777108461691!5m2!1sen!2sph"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LocationSection;
