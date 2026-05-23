import React from 'react'

const InclusionSection = () => {
  return (
    <div id="facilities" className="w-full relative bg-amber-100" style={{ backgroundColor: '#DDC8AA' }}>
      {/* Decorative left border text */}
      <div className="hidden lg:flex absolute left-0 top-0 bottom-0 w-12 lg:w-16 text-white text-xs font-semibold flex-col justify-center items-center py-8 overflow-hidden" style={{ backgroundColor: '#161616', writingMode: 'vertical-rl', textOrientation: 'mixed', lineHeight: '2.5', fontFamily: 'Aboreto', whiteSpace: 'nowrap' }}>
        HIDDEN OASIS ● HIDDEN OASIS ● HIDDEN OASIS ● HIDDEN OASIS ● HIDDEN OASIS ● HIDDEN OASIS ● HIDDEN OASIS ● HIDDEN OASIS ● HIDDEN OASIS ● HIDDEN OASIS ● HIDDEN OASIS ● HIDDEN OASIS ● HIDDEN OASIS ● HIDDEN OASIS ● HIDDEN OASIS 
      </div>

      <div className="w-full px-4 sm:px-8 md:pl-20 md:pr-20 lg:pl-20 lg:pr-20 py-12 sm:py-16 md:py-20">
        {/* Cafe Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center mb-12 md:mb-20">
          <div className="rounded-3xl overflow-hidden h-64 sm:h-80 md:h-96">
            <img 
              src="./coffee.jpg" 
              alt="Cafe"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4 md:mb-6 tracking-wide" style={{ fontFamily: 'Aboreto' }}>THE HIDDEN OASIS CAFE</h2>
            <p className="text-gray-700 text-justify mb-3 md:mb-4 text-sm sm:text-base leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p className="text-gray-700 text-justify text-sm sm:text-base leading-relaxed">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>
        </div>

        {/* Bar Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center mb-12 md:mb-20">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4 md:mb-6 tracking-wide" style={{ fontFamily: 'Aboreto' }}>THE HIDDEN OASIS BAR</h2>
            <p className="text-gray-700 text-justify mb-3 md:mb-4 text-sm sm:text-base leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p className="text-gray-700 text-justify text-sm sm:text-base leading-relaxed">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>
          <div className="order-1 md:order-2 rounded-3xl overflow-hidden h-64 sm:h-80 md:h-96">
            <img 
              src="./bar.jpg" 
              alt="Bar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Pool Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center">
          <div className="rounded-3xl overflow-hidden h-64 sm:h-80 md:h-96">
            <img 
              src="./pool.jpg" 
              alt="Pool"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4 md:mb-6 tracking-wide" style={{ fontFamily: 'Aboreto' }}>THE HIDDEN OASIS POOL</h2>
            <p className="text-gray-700 text-justify mb-3 md:mb-4 text-sm sm:text-base leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p className="text-gray-700 text-justify text-sm sm:text-base leading-relaxed">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InclusionSection;
