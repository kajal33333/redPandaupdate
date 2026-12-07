
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function HowToReachPage() {
    useEffect(() => {
        const items = document.querySelectorAll<HTMLElement>('.travel-reveal');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('travel-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
        );

        items.forEach((item) => observer.observe(item));

        return () => observer.disconnect();
    }, []);

    return (

        <div className="min-h-screen w-full bg-[#f7f5f0] text-[#292923]">
            <Helmet>
                <title>How to Reach Red Panda Outpost | Travel Guide</title>
                <meta
                    name="description"
                    content="Find travel routes and directions to reach Red Panda Outpost from Bagdogra and Bhadrapur."
                />
            </Helmet>
            <Navbar />

            <main className="w-full pt-[64px]">
                <style>{`
          .travel-reveal {
            opacity: 0;
            transform: translateY(38px);
            transition: opacity 1.2s ease, transform 1.2s cubic-bezier(.22, 1, .36, 1);
            will-change: opacity, transform;
          }
          .travel-reveal.travel-visible {
            opacity: 1;
            transform: translateY(0);
          }
          @media (prefers-reduced-motion: reduce) {
            .travel-reveal {
              opacity: 1;
              transform: none;
              transition: none;
            }
          }
        `}</style>

                {/* ORIGINAL BANNER */}
                <section className="w-full overflow-hidden bg-[#e9e5dc]">
                    <img
                        src="/images/how-to-reach-banner.webp"
                        alt="How to reach Red Panda Outpost"
                        className="block h-auto w-full object-contain"
                    />
                </section>

                {/* ORIGINAL HEADING AND INTRODUCTION */}
                <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
                    <div className="mx-auto max-w-4xl text-center">
                        <h1 className="font-serif text-3xl leading-tight text-[#292923] md:text-5xl">
                            How to Reach Red Panda Outpost Near Singalila National Park
                        </h1>
                        <div className="mx-auto mt-7 h-[2px] w-16 bg-[#a96343]" />
                        <p className="mt-8 text-base font-light leading-relaxed text-[#626057] md:text-lg">
                            For Indian travelers and inbound international travelers, the
                            preferred port of arrival and departure is{' '}
                            <strong className="font-semibold text-[#292923]">
                                Bagdogra Airport (IXB)
                            </strong>{' '}
                            in Siliguri, West Bengal.
                        </p>
                    </div>
                </section>

                {/* ROUTE MAP */}
                <section className="mx-auto max-w-7xl px-6 pb-16 md:pb-20">
                    <div className="overflow-hidden">
                        <img
                            src="/images/how-to-reach-map.webp"
                            alt="Route map to Red Panda Outpost"
                            loading="lazy"
                            className="block h-auto w-full object-contain"
                        />
                    </div>
                </section>

                {/* TRAVEL INFORMATION - VERTICAL TIMELINE */}
                <section className="bg-[#f1eee7] px-6 py-16 md:py-24">
                    <div className="mx-auto max-w-5xl">
                        <div className="relative">
                            {/* Continuous vertical line */}
                            <div className="absolute bottom-5 left-[7px] top-2 w-px bg-[#c9a18b] md:left-[9px]" />

                            <div className="space-y-16 md:space-y-20">
                                <article className="travel-reveal group relative grid grid-cols-[20px_1fr] gap-5 pb-8 last:pb-0 md:grid-cols-[26px_1fr] md:gap-7">
                                    <span className="relative z-10 mt-2 h-[15px] w-[15px] rounded-full border-[3px] border-[#a96343] bg-[#f1eee7] transition-all duration-500 group-hover:scale-150 group-hover:bg-[#a96343] md:h-[19px] md:w-[19px]" />
                                    <p className="text-base font-light leading-[1.9] text-[#626057] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#292923] md:text-lg">
                                        <strong className="font-medium text-[#292923]">
                                            International guests
                                        </strong>{' '}
                                        traveling from Bagdogra – India, will need to go through
                                        immigration at the{' '}
                                        <strong className="font-medium text-[#292923]">
                                            Kakarbhitta border
                                        </strong>{' '}
                                        in Nepal and will require a{' '}
                                        <strong className="font-medium text-[#292923]">
                                            valid multiple entry tourist visa for Nepal and a multiple
                                            entry tourist visa for India.
                                        </strong>{' '}
                                        Visa on arrival facility is also available at Kakarbita for
                                        international guests. The complete journey may take upto 5
                                        hours with the last stretch of 1-1.5 hours being covered in{' '}
                                        <strong className="font-medium text-[#292923]">
                                            4x4 Boleros
                                        </strong>{' '}
                                        as the roads are unpaved for the last section of the journey.
                                        Red Panda Outpost representative will receive you at the
                                        airport and also assist for immigration and the onward
                                        journey.
                                    </p>
                                </article>

                                <article className="travel-reveal group relative grid grid-cols-[20px_1fr] gap-5 pb-8 last:pb-0 md:grid-cols-[26px_1fr] md:gap-7">
                                    <span className="relative z-10 mt-2 h-[15px] w-[15px] rounded-full border-[3px] border-[#a96343] bg-[#f1eee7] transition-all duration-500 group-hover:scale-150 group-hover:bg-[#a96343] md:h-[19px] md:w-[19px]" />
                                    <p className="text-base font-light leading-[1.9] text-[#626057] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#292923] md:text-lg">
                                        International guests traveling from within Nepal have the
                                        option to arrive in and depart from{' '}
                                        <strong className="font-medium text-[#292923]">
                                            Bhadrapur airport (BDP),
                                        </strong>{' '}
                                        also known as Chandragadhi airport. The drive to Reda Panda
                                        Outpost can take approximately 4 hours.
                                    </p>
                                </article>

                                <article className="travel-reveal group relative grid grid-cols-[20px_1fr] gap-5 pb-8 last:pb-0 md:grid-cols-[26px_1fr] md:gap-7">
                                    <span className="relative z-10 mt-2 h-[15px] w-[15px] rounded-full border-[3px] border-[#a96343] bg-[#f1eee7] transition-all duration-500 group-hover:scale-150 group-hover:bg-[#a96343] md:h-[19px] md:w-[19px]" />
                                    <p className="text-base font-light leading-[1.9] text-[#626057] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#292923] md:text-lg">
                                        Indian guests traveling from Bagdogra-India, can drive
                                        straight upto Red Panda Outpost without immigration. The
                                        journey is through the Singalila National Park with
                                        Manebhanjan being the entry point for the same. Beyond
                                        Manebhanjan only registered vehicles are allowed to ply.
                                        Indian guests are required to carry a valid Election Voter Id
                                        card or Aadhar card for the same. The journey takes around 4
                                        hours from Bagdogra airport to Red Panda Outpost. Our
                                        representative will receive you at the airport and assist
                                        for the onward journey.
                                    </p>
                                </article>
                                <article className="travel-reveal group relative grid grid-cols-[20px_1fr] gap-5 pb-8 last:pb-0 md:grid-cols-[26px_1fr] md:gap-7">
                                    <span className="relative z-10 mt-2 h-[15px] w-[15px] rounded-full border-[3px] border-[#a96343] bg-[#f1eee7] transition-all duration-500 group-hover:scale-150 group-hover:bg-[#a96343] md:h-[19px] md:w-[19px]" />
                                    <p className="text-base font-light leading-[1.9] text-[#626057] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#292923] md:text-lg">
                                        Guests are requested to arrive Bagdogra/Bhadrapur airport before 10 a.m and book departure flight post 5 p.m. For any reasons this is not an option, it is suggested to spend a night at Bagdogra.
                                    </p>
                                </article>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
