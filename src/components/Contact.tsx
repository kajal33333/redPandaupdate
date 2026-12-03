import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-stone-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.pexels.com/photos/11278153/pexels-photo-11278153.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-rust-300 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
              Plan Your Journey
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-6 font-medium">
              Book your stay at the outpost
            </h2>
            <div className="w-16 h-px bg-rust-400 mb-8" />
            <p className="text-white/70 text-lg leading-relaxed mb-10 font-light">
              Whether you are planning a red panda expedition, a trekking journey
              through Singalila, or a quiet retreat in the mountains, write to us
              and we will help you plan every step of your journey.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-rust-500/20 rounded-sm">
                  <Phone className="text-rust-300" size={20} />
                </div>
                <div>
                  <p className="text-rust-300 text-xs tracking-widest uppercase">Phone</p>
                  <p className="text-white/85 font-light">+91 98300 12345</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-rust-500/20 rounded-sm">
                  <Mail className="text-rust-300" size={20} />
                </div>
                <div>
                  <p className="text-rust-300 text-xs tracking-widest uppercase">Email</p>
                  <p className="text-white/85 font-light">stay@redpandaoutpost.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-rust-500/20 rounded-sm">
                  <MapPin className="text-rust-300" size={20} />
                </div>
                <div>
                  <p className="text-rust-300 text-xs tracking-widest uppercase">Location</p>
                  <p className="text-white/85 font-light">Jaubari, Singalila Ridge, Darjeeling District, West Bengal</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-sm border border-white/10 p-8 md:p-10">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <CheckCircle className="text-rust-300 mb-4" size={56} />
                <p className="font-serif text-2xl text-white mb-2">Thank you!</p>
                <p className="text-white/60 font-light">
                  Your enquiry has been received. We will get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2">
               <div className="flex flex-col gap-5">
                  <div>
                    <label className="block text-white/60 text-xs tracking-widest uppercase mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-white/5 border border-white/15 rounded-sm px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-rust-400 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-xs tracking-widest uppercase mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full bg-white/5 border border-white/15 rounded-sm px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-rust-400 transition-colors"
                      placeholder="you@email.com"
                    />
                  </div>
                  <div>
  <label className="block text-white/60 text-xs tracking-widest uppercase mb-2">
    Mobile Number
  </label>
  <input
    type="tel"
    required
    
    className="w-full bg-white/5 border border-white/15 rounded-sm px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-rust-400 transition-colors"
    placeholder="Your mobile number"
  />
</div>
                </div>
               
                
                <div>
                  <label className="block text-white/60 text-xs tracking-widest uppercase mb-2">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    className="w-full bg-white/5 border border-white/15 rounded-sm px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-rust-400 transition-colors resize-none"
                    placeholder="Tell us about your travel plans..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-rust-500 hover:bg-rust-600 text-white text-sm font-medium tracking-wide rounded-sm transition-all duration-300 hover:shadow-lg hover:shadow-rust-500/30"
                >
                  <Send size={16} />
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
