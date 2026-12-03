import { MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-dark border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
          src="/images/logo-redpanda.webp"
          alt="Red Panda Outpost"
          className="w-[318px] h-full object-cover invert"
        />
            </div>
            <p className="text-white/50 text-sm leading-relaxed font-light max-w-xs">
              An intimate wilderness homestay on the misty ridges of Jaubari —
              your gateway to the red panda in the Eastern Himalayas.
            </p>
          </div>

          <div>
            <h4 className="text-white/80 font-medium text-sm tracking-widest uppercase mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Our Story', href: '#story' },
                { label: 'The Red Panda', href: '#red-panda' },
                { label: 'Accommodation', href: '#accommodation' },
                { label: 'Expeditions', href: '#tours' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-white/50 hover:text-rust-300 text-sm font-light transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white/80 font-medium text-sm tracking-widest uppercase mb-5">
              Get in Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/50 text-sm font-light">
                <MapPin size={18} className="text-rust-400 shrink-0 mt-0.5" />
                Jaubari, Singalila Ridge, Darjeeling District, West Bengal, India
              </li>
              <li className="flex items-center gap-3 text-white/50 text-sm font-light">
                <Phone size={18} className="text-rust-400 shrink-0" />
                +91 98300 12345
              </li>
              <li className="flex items-center gap-3 text-white/50 text-sm font-light">
                <Mail size={18} className="text-rust-400 shrink-0" />
                stay@redpandaoutpost.com
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs font-light">
            © {new Date().getFullYear()} Red Panda Outpost. All rights reserved.
          </p>
          <p className="text-white/40 text-xs font-light tracking-wide">
            Save Red Panda · Save Himalayas · Save Water
          </p>
        </div>
      </div>
    </footer>
  );
}
