
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import WhyTravelWithUs from '@/components/WhyTravelWithUs';
import Story from '@/components/Story';
import RedPanda from '@/components/RedPanda';
// import Accommodation from '@/components/Accommodation';
import SustainabilityPageSection from '@/components/sustainability/page';
import Tours from '@/components/Tours';
import ContactPageSection from '@/components/contact-us/page';
import Singalila from '@/components/Singalila';
// import Gallery from '@/components/Gallery';
// import Reviews from '@/components/Reviews';
import FounderNote from '@/components/FounderNote';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import AboutSection from '@/components/About/page';

import MeetTheTeam from './components/MeetTheTeam';
import CTASection from './components/CTASection';

import Accommodation from './components/HomeAccommodation';
import AccommodationPage from './components/accommodation-at-red-panda/page';
import SingalilaPages from './components/singalila-national-park/page';
import HowToReachPage from './components/HowToReachPage';
import RedPandaExpeditionPage from './components/RedPandaExpeditionPage';
import Gallery from './components/Gallery';
function SingalilaPage() {
  return (
    <div className="min-h-screen bg-stone-bg">
      <Navbar />
      <main>
        <SingalilaPages />
      </main>
      <Footer />
    </div>
  );
}

function AccommodationRoute() {
  return (
    <div className="min-h-screen bg-stone-bg">
      <Navbar />
      <main>
        <AccommodationPage />
      </main>
      <Footer />
    </div>
  );
}

function SustainabilityRoute() {
  return (
    <div className="min-h-screen bg-stone-bg">
      <Navbar />
      <main>
        <SustainabilityPageSection />
      </main>
      <Footer />
    </div>
  );
}

function ContactRoute() {
  return (
    <div className="min-h-screen bg-stone-bg">
      <Navbar />
      <main>
        <ContactPageSection />
      </main>
      <Footer />
    </div>
  );
}

  function GalleryRoute() {
  return (
    <div className="min-h-screen bg-stone-bg">
      <Navbar />
      <main>
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

  if (currentPath === '/singalila-national-park') {
    return <SingalilaPage />;
  }

  if (currentPath === '/how-to-reach') {
    return <HowToReachPage />;
  }

  if (
    currentPath === '/red-panda-expedition'
  ) {
    return <RedPandaExpeditionPage />;
  }

  if (currentPath === '/accommodation-at-red-panda') {
    return <AccommodationRoute />;
  }

  if (currentPath === '/contact-us') {
    return <ContactRoute />;
  }

  if (currentPath === '/sustainability') {
    return <SustainabilityRoute />;
  }

  if (currentPath === '/gallery') {
  return <GalleryRoute />;
}

  return (
    <div className="min-h-screen bg-stone-bg">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <Accommodation />
        <CTASection />
        <MeetTheTeam />
        <WhyTravelWithUs />
        <RedPanda />
        <Story />
        {/* <Accommodation /> */}
        <Tours />
       
        {/* <Gallery /> */}
        {/* <Reviews /> */}
        <FounderNote />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
