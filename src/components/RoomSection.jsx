import React from 'react'

const RoomSection = () => {
  const rooms = [
    {
      id: 1,
      title: "Solace",
      image: "solace.jpg",
      description: "Experience tranquility in our Solace room."
    },
    {
      id: 2,
      title: "Grandeur",
      image: "grandeur.jpg",
      description: "Indulge in luxury and elegance with our Grandeur suite."
    },
    {
      id: 3,
      title: "Crown",
      image: "crown.jpg",
      description: "Royal comfort awaits you in our Crown room."
    },
    {
      id: 4,
      title: "Perch 1",
      image: "perch 1.jpg",
      description: "Enjoy scenic views from our Perch 1 room."
    },
    {
      id: 5,
      title: "Perch 2",
      image: "perch 2.jpg",
      description: "A perfect retreat in our elevated Perch 2 suite."
    },
    {
      id: 6,
      title: "Skyroom",
      image: "skyroom.jpg",
      description: "Touch the clouds in our stunning Skyroom."
    },
    {
      id: 7,
      title: "Twinspire",
      image: "twinspire.jpg",
      description: "Experience double the comfort in our Twinspire room."
    }
  ]

  return (
    <div id="rooms" className="w-full min-h-screen relative" style={{ backgroundImage: "url('./The Resort Experience.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="w-full px-4 sm:px-8 md:px-16 lg:px-20 py-12 sm:py-16 md:py-20">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-8 sm:mb-12 md:mb-16 text-center">The Resort Experience</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {rooms.map((room) => (
            <div key={room.id} className="flex flex-col">
              <div className="mb-3 sm:mb-4 rounded-3xl overflow-hidden h-40 sm:h-44 md:h-48">
                <img 
                  src={`./${room.image}`}
                  alt={room.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-black mb-2">{room.title}</h3>
              <p className="text-xs sm:text-sm text-gray-700 text-justify">{room.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RoomSection;
