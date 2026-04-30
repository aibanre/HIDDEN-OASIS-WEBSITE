import Header from "./components/Header.jsx";
import HeroSection from "./components/HeroSection.jsx"
import RoomSection from "./components/RoomSection.jsx"
import InclusionSection from "./components/InclusionSection.jsx"
import TestimonialsSection from "./components/TestimonialsSection.jsx"
import LocationSection from "./components/LocationSection.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="App">
      <Header />
      <HeroSection/>
      <RoomSection />
      <InclusionSection />
      <TestimonialsSection />
      <LocationSection />
      <Footer/>
    </div>
  );
}

export default App;
