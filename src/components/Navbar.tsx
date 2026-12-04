
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Accommodation', href: '/accommodation-at-red-panda' },
  { label: 'Singalila National Park', href: '/singalila-national-park' },
 
  { label: 'Red Panda Expedition', href: '#tours' },
  { label: 'Contact Us', href: '/contact-us' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    onScroll();
    window.addEventListener('scroll', onScroll);

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href) => {
    setMobileOpen(false);
  
    if (href === '/contact-us') {
      window.location.href = href;
      return;
    }
  
    if (href === '/accommodation-at-red-panda' || href === '/contact') {
      window.location.href = href;
      return;
    }
    if (href === '/singalila-national-park' || href === '/contact') {
      window.location.href = href;
      return;
    }
    
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
  
    const el = document.querySelector(href);
  
    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-stone-dark/95 backdrop-blur-md py-3 shadow-lg shadow-black/20'
            : 'bg-transparent py-3 sm:py-5'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">

          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center shrink-0"
          >
            <img
              src="/images/logo-redpanda.webp"
              alt="Red Panda Outpost"
              className="w-[180px] sm:w-[230px] lg:w-[260px] xl:w-[280px] h-auto object-contain invert"
            />
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-4 xl:gap-7">
            {navLinks.map((link, index) => (
              <li key={`${link.label}-${index}`}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="text-sm font-medium text-white/90 hover:text-rust-300 transition-colors duration-300 relative group whitespace-nowrap"
                >
                  {link.label}

                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-rust-400 transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="hidden lg:inline-flex items-center justify-center px-4 xl:px-6 py-2.5 bg-rust-500 hover:bg-rust-600 text-white text-sm font-medium rounded-sm whitespace-nowrap transition-all duration-300"
          >
            Book Your Stay
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden flex items-center justify-center text-white p-2 rounded-md hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>
      </header>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          mobileOpen
            ? 'opacity-100 visible'
            : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        {/* Mobile Background */}
       <div
  className="absolute inset-0 bg-stone-dark"
  onClick={() => setMobileOpen(false)}
  aria-hidden="true"
/>

        {/* Mobile Links */}
       <nav className="relative h-full w-full flex flex-col items-center justify-start gap-6 px-6 pt-24 pb-8 overflow-y-auto">
          {navLinks.map((link, index) => (
            <a
              key={`${link.label}-${index}`}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="font-serif text-xl sm:text-2xl text-white/90 hover:text-rust-300 transition-colors text-center"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="mt-3 inline-flex items-center justify-center px-8 py-3 bg-rust-500 hover:bg-rust-600 text-white text-sm font-medium rounded-sm transition-colors"
          >
            Book Your Stay
          </a>
        </nav>
      </div>
    </>
  );
}
