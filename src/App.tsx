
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
import SingalilaPage from '@/components/SingalilaPage';
import HowToReachPage from '@/components/HowToReachPage';
import RedPandaExpeditionPage from '@/components/RedPandaExpeditionPage';

function App() {
  const currentPath = window.location.pathname;

  if (currentPath === '/singalila') {
    return <SingalilaPage />;
  }

  if (currentPath === '/how-to-reach') {
    return <HowToReachPage />;
  }

  if (currentPath === '/tours' || currentPath === '/red-panda-expedition') {
    return <RedPandaExpeditionPage />;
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
