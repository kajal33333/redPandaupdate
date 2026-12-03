
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import WhyTravelWithUs from '@/components/WhyTravelWithUs';
import Story from '@/components/Story';
import RedPanda from '@/components/RedPanda';
import Accommodation from '@/components/Accommodation';
import Tours from '@/components/Tours';
import Singalila from '@/components/Singalila';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import FounderNote from '@/components/FounderNote';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import AboutSection from '@/components/About/page';
import AccommodationSection from '@/components/Accommodation/page';

function SingalilaPage() {
  return (
    <div className="min-h-screen bg-stone-bg">
      <Navbar />
      <main>
        <section
          id="story"
          className="min-h-screen bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/public/images/mountain-bg.webp')" }}
        />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  const currentPath = window.location.pathname;

  if (currentPath === '/singalila') {
    return <SingalilaPage />;
  }

  return (
    <div className="min-h-screen bg-stone-bg">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <AccommodationSection />
        <WhyTravelWithUs />
        <Story />
        <RedPanda />
        <Accommodation />
        <Tours />
        <Singalila />
        <Gallery />
        {/* <Reviews /> */}
        <FounderNote />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
