import React from 'react'

const Footer = () => {
  return (
    <footer className="w-full bg-gray-700 text-white py-8 sm:py-10 md:py-12 px-4 sm:px-8 md:px-16" style={{ backgroundColor: '#3A554A' }}>
      <div className="max-w-7xl mx-auto">
        {/* Footer Content Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-6 md:mb-8">
          {/* Location */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2 md:mb-3">Location</h3>
            <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
              Maranjita St. Paz Village, Gingoog City, Philippines, 9014
            </p>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2 md:mb-3">Contacts</h3>
            <p className="text-gray-200 text-sm sm:text-base mb-1 md:mb-2">(088) 859 0203</p>
            <p className="text-gray-200 text-sm sm:text-base">hidenoasisresort@gmail.com</p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2 md:mb-3">Navigation</h3>
            <ul className="space-y-1">
              <li><a href="#resort" className="text-gray-200 text-sm sm:text-base hover:text-white transition-colors">Resort</a></li>
              <li><a href="#facilities" className="text-gray-200 text-sm sm:text-base hover:text-white transition-colors">Facilities</a></li>
              <li><a href="#rooms" className="text-gray-200 text-sm sm:text-base hover:text-white transition-colors">Rooms</a></li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2 md:mb-3">Socials</h3>
            <div className="flex gap-3 sm:gap-4">
              <a href="https://www.facebook.com/share/1BDJ4ZkMzS/" target="_blank" rel="noopener noreferrer" className="w-8 sm:w-10 h-8 sm:h-10 rounded-full flex items-center justify-center transition-colors text-base sm:text-lg" style={{ backgroundColor: '#243A45' }}>
                <i className="fab fa-facebook-f text-white"></i>
              </a>
              <a href="https://www.instagram.com/hiddenoasisph?igsh=ajNleGRvMGU2ZDZx" target="_blank" rel="noopener noreferrer" className="w-8 sm:w-10 h-8 sm:h-10 rounded-full flex items-center justify-center transition-colors text-base sm:text-lg" style={{ backgroundColor: '#243A45' }}>
                <i className="fab fa-instagram text-white"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-gray-600 mb-4 md:mb-6" />

        {/* Copyright */}
        <div className="text-center">
          <p className="text-gray-200 text-sm sm:text-base">2026 • HIDDEN OASIS</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer;
