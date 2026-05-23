import React from 'react'

const HeroSection = () => {
  return (
    <div id="resort" className="w-full h-[100vh] px-4 sm:px-8 md:pl-28 md:pr-[748px] py-10 pt-16 inline-flex flex-col justify-center items-center gap-2.5" style={{ backgroundImage: "url('./bg.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="w-full sm:w-[95%] md:w-[618.49px] h-fit px-4 sm:pl-8 sm:pr-8 md:pl-14 md:pr-16 py-5 bg-gradient-to-l from-zinc-300/0 via-zinc-800/75 to-neutral-500/0 flex flex-col gap-6 items-start">
            <div className="w-full text-justify justify-center text-white text-2xl sm:text-3xl md:text-4xl font-semibold font-['Montserrat']">Escape to Your Hidden Oasis. A Tranquil resort and cafe experience. </div>
            <div className="w-full h-auto sm:h-auto md:h-14 text-justify justify-center text-white text-base sm:text-lg md:text-2xl font-normal font-['Lato']">Discover unparalleled relaxation and exquisite flavors in our secluded paradise</div>
            <a href="#location" className="p-2.5 bg-orange-400 rounded-2xl flex flex-col justify-center items-center gap-2.5 overflow-hidden text-center text-white text-base sm:text-lg md:text-2xl font-normal font-['Lato'] transition duration-300 ease-out hover:bg-orange-500 hover:shadow-2xl hover:-translate-y-0.5 active:scale-95">
                Book now
            </a>
        </div>
    </div>
  )
}

export default HeroSection;
