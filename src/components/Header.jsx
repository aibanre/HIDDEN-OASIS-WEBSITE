export default function Header() {
  return (
    <div className="w-full h-16 p-2.5 bg-orange-200 inline-flex justify-between items-center overflow-hidden fixed top-0 left-0 z-50">
    <div className="w-20 sm:w-24 md:w-32 h-16 p-2.5 inline-flex flex-col justify-center items-center gap-2.5 overflow-hidden ">
        <img className="w-16 sm:w-20 md:w-24 h-16 sm:h-20 md:h-24" src="./logo.png" />
    </div>
    <div className="hidden sm:flex flex-1 self-stretch px-6 sm:px-8 md:px-11 py-2.5 justify-end items-center gap-4 sm:gap-6 md:gap-8 overflow-hidden">
        <a href="#resort" className="text-center justify-center text-black text-sm sm:text-base md:text-lg font-semibold font-['Lato'] transition duration-300 ease-out hover:text-orange-600 hover:-translate-y-0.5 hover:scale-105">Resort</a>
        <a href="#facilities" className="text-center justify-center text-black text-sm sm:text-base md:text-lg font-semibold font-['Lato'] transition duration-300 ease-out hover:text-orange-600 hover:-translate-y-0.5 hover:scale-105">Facilities</a>
        <a href="#rooms" className="text-center justify-center text-black text-sm sm:text-base md:text-lg font-semibold font-['Lato'] transition duration-300 ease-out hover:text-orange-600 hover:-translate-y-0.5 hover:scale-105">Rooms</a>
        <a href="#location" className="w-20 sm:w-24 md:w-28 px-2 sm:px-3 md:px-3.5 py-2 bg-orange-400 rounded-[10px] inline-flex flex-col justify-center items-center gap-0.5 overflow-hidden text-center text-black text-xs sm:text-sm md:text-lg font-semibold font-['Lato'] transition duration-300 ease-out hover:bg-orange-500 hover:shadow-lg hover:-translate-y-0.5 active:scale-95">
            Book now
        </a>
    </div>
    <div className="sm:hidden text-black text-lg font-semibold">☰</div>
</div>
  );
}
