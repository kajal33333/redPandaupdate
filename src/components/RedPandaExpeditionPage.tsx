
import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from './Navbar';
import Footer from './Footer';

const itinerary = [
    {
        day: 'DAY 01',
        title: 'Arrival at Airport and Transfer to the Red Panda Outpost',
        paragraphs: [
            <>For Indian travelers and inbound travelers, the preferred port of arrival and departure will be <strong>Bagdogra airport (IXB)</strong> in Siliguri, West Bengal.</>,
            <>International guests traveling from within Nepal have the option to arrive in and depart from <strong>Bhadrapur airport (BDP)</strong>, also known as <strong>Chandragadhi airport.</strong></>,
            <>International guests arriving for the expedition through India will have to go through immigration at the <strong>Kakarbhitta border</strong> in Nepal and will require a <strong>valid multiple entry tourist visa for Nepal and a multiple entry tourist visa for India.</strong></>,
            <>The Red Panda Outpost is located in the tiny village of <strong>Jaubari in Nepal,</strong> at the border that touches India. Guests are requested to arrive <strong>before 10 AM</strong> as it can take up to <strong>5 hours from / to Bagdogra</strong> and approximately <strong>3.5 hours from / to Bhadrapur</strong> to cover the distance by road. We will be travelling to a remote location on the India – Nepal border so some buffer time is always helpful.</>,
            <>Due to limited flight connectivity or logistics challenges, if you need to spend a night in Bagdogra upon arrival the previous day or departure the following day, we are happy to help you book a hotel at an <strong>additional cost.</strong></>,
            <>The last stretch of the journey which takes 1-1.5 hours does not have any metalled roads. We will be travelling in comfortable <strong>4x4 Boleros</strong> and arrive at our homestay by early evening.</>,
            <>The evening is for leisure. Guests will receive a brief <strong>orientation,</strong> following which they can enjoy a sumptuous <strong>dinner and overnight</strong> at the property.</>
        ]
    },
    {
        day: 'DAYS 02–05',
        title: 'Red Pandas, Birdwatching and More!',
        paragraphs: [
            <>For the duration of your stay, our expert tracking team will leave early each morning to look for signs of the Red Panda, in the contiguous forests around Singalila National Park in Nepal and India. Guests have the option of participating in this morning ritual and assisting these local trackers on established trails.</>,
            <>Although there will be some flexibility in the main since the main goal of this expedition revolves around a particular species, the main focus will be to get enough time observing and photographing this elusive species.</>,
            <>After a hearty breakfast, we spend the morning birdwatching in the area, home to over 350 species of birds.</>,
            <>Once the tracking team reverts with positive information of fresh signs or a sighting of the red panda, guests will move to the area with a naturalist. 4x4 Boleros are used to get to the location if the sighting is close to a motorable road. On certain occasions, or for a more active experience, we may hike to the site depending on the location. Usually the last leg involves trekking through dense forests to reach the sighting location.</>,
            <>Depending on how the day unfolds, enjoy a picnic lunch on site or return back to Red Panda Outpost for lunch.</>,
            <>Late afternoons are usually very misty. Use this time for reading, or indulge in birdwatching in the area around Red Panda Outpost.</>,
            <>Spend your evenings relaxing by the fire, and gather for dinner before tucking into a warm bed.</>
        ]
    },
    {
        day: 'DAY 06',
        title: 'Departure',
        paragraphs: [
            <>After an early breakfast to fuel for the day, we say goodbye to the mountains and depart for Bagdogra. We request guests to book their departure flights post 5 PM.</>,
            <>Guests departing from India, including international guests with a valid Indian visa, can fly out from Bagdogra. For those traveling through Nepal, the exit airport would be Bhadrapur.</>
        ]
    }
];

const inclusions = [
    '5 nights and 6 days stay at Red Panda Outpost, Jaubari',
    '4-day Red Panda Expedition with tracker and naturalist support',
    'All meals at Red Panda Outpost, including tea and coffee refills',
    'Shared porters and 4X4 Safari Boleros',
    'Wildlife permit costs and conservation fees',
    'Still camera permits, one per person',
    'Trek or visit to Sandakphu top / neighbouring villages, subject to applicable restrictions'
];

const exclusions = [
    "Cost for any supplementary services consumed",

    "Meals and beverages enroute to and from Red Panda Outpost on Day 1 and last day.",

    "Cost for Airfare, Train fare, Insurance Premiums",

    "Cost for personal expenses such as laundry, soft drinks and alcoholic beverages, incidentals, porter charges, tips etc.",
];

/* Original packing content from the reference page */
const packing = [
    {
        title: 'Essential Gear',
        items: [
            {
                text: 'Backpack – Lightweight, waterproof, and comfortable for short treks'
            },
            {
                text: 'Binoculars'
            },
            {
                text: 'Camera with Zoom Lens, Extra Batteries and Data Cards'
            },
            {
                text: 'Notebook & Field Guides',
                links: [
                    {
                        label: 'Birds of Nepal by Grimmett, Inskipp and Inskipp',
                        href: 'https://www.amazon.in/Birds-Nepal-Revised-Richard-Grimmett/dp/9386432927'
                    },
                    {
                        label: 'Rhododendrons of Singalila National Park: A Field Guide by Upakar Rai',
                        href: 'https://www.amazon.in/dp/9362614782'
                    }
                ]
            },
            {
                text: 'Flashlight / Headlamp'
            },
            {
                text: 'Trekking Poles – Helpful for steep and rugged terrain. Please note we can also provide locally made bamboo poles'
            }
        ]
    },
    {
        title: 'Clothing & Footwear',
        items: [
            {
                text: 'Waterproof & Windproof Jacket – To stay dry and warm in misty forests'
            },
            {
                text: 'Moisture-Wicking Base Layers – Lightweight for breathability'
            },
            {
                text: 'Insulated Fleece or Down Jacket – For warmth at higher altitudes'
            },
            {
                text: 'Hiking Pants – Durable and comfortable for long hikes'
            },
            {
                text: 'Gloves & Hat / Beanie – For warmth in chilly weather'
            },
            {
                text: 'Hiking Boots – Sturdy, waterproof, and with a good grip'
            },
            {
                text: 'Extra Socks – Wool or synthetic socks to keep feet warm and dry'
            }
        ]
    },
    {
        title: 'Health & Safety',
        items: [
            {
                text: 'Personal Medications – Any prescribed medicines you need and a first aid kit that might include bandaids, altitude sickness medication, pain relievers etc,'
            },
            {
                text: 'Insect Repellent'
            },
            {
                text: 'Sunscreen & Lip Balm – For protection from harsh sun at high altitudes'
            },
            {
                text: 'Rehydration Salts / Electrolytes – To prevent dehydration'
            }
        ]
    }
];


const precautions = [
    {
        title: 'What should I know about altitude sickness?',
        text: 'Singalila’s altitude ranges from 7,000 to 12,000 feet, while Red Panda Outpost is located at 10,000 feet. Only a small percentage of guests encounter altitude sickness during the initial one or two days, but basic care and precautions can help avoid most issues. Rarely does a serious condition occur. A few staff members are trained in basic first aid. In case of a medical emergency, a vehicle is available 24x7 and a doctor can be consulted virtually. If further medical assistance is required, guests would need to travel up to 2 hours for medical assistance and 4 hours to reach a big hospital.'
    },
    {
        title: 'How can I stay hydrated during the expedition?',
        text: 'Drink plenty of water to help your body adjust to the altitude and acclimatize. Avoid drinking alcohol during the first two days, and consume alcohol and caffeine in moderation for the rest of the trip.'
    },
    {
        title: 'Should I carry my own medicines?',
        text: 'Since you will be traveling to a remote mountainous area, remember to carry any essential medication and personal prescriptions.'
    },
    {
        title: 'What kind of clothing should I pack?',
        text: 'The weather can be unpredictable, with fluctuations in temperatures and strong winds. During winter, temperatures can reach -5 degrees at night, while days are usually around 4–5 degrees.'
    },
    {
        title: 'Will mobile networks and internet be available?',
        text: 'Mobile networks are patchy, and basic internet connectivity is available, although there might be occasional network breakdowns that take time to fix. We advise you to activate international roaming for the duration of your trip and inform your family and friends of your itinerary beforehand.'
    },
    {
        title: 'Should I carry cash or cards?',
        text: 'ATMs are available in and around Bagdogra airport and not after that, so carry enough cash for expenses.'
    },
    {
        title: 'How can I travel sustainably?',
        text: 'Carry refillable insulated water bottles, avoid plastic waste, and respect wildlife guidelines to minimize your impact on the fragile ecosystem.'
    }
];

function SectionHeading({
    eyebrow,
    title,
    description
}: {
    eyebrow: string;
    title: string;
    description?: string;
}) {
    return (
        <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#a96343]">
                {eyebrow}
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#292923] md:text-5xl">
                {title}
            </h2>

            {description && (
                <p className="mt-5 text-base font-light leading-relaxed text-[#626057] md:text-lg">
                    {description}
                </p>
            )}
        </div>
    );
}

function TimelineItem({
    item
}: {
    item: (typeof itinerary)[number];
}) {
    return (

        <article className="relative pb-20 pl-8 last:pb-0 md:pl-20">
            <div className="absolute bottom-0 left-[7px] top-0 w-px bg-[#c8b8a7] md:left-[23px]" />

            <div className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full border-[3px] border-[#a96343] bg-[#eeece5] shadow-[0_0_0_7px_rgba(169,99,67,0.10)] md:left-4">
                <span className="h-1.5 w-1.5 rounded-full bg-[#a96343] motion-safe:animate-pulse" />
            </div>

            <div className="mb-10">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a96343]">
                    {item.day}
                </p>

                <h3 className="mt-3 max-w-4xl font-serif text-3xl leading-tight text-[#292923] md:text-5xl">
                    {item.title}
                </h3>
            </div>

            <div>
                {item.paragraphs.map((paragraph, index) => (
                    <div
                        key={`${item.day}-${index}`}
                        className="group relative grid grid-cols-[20px_1fr] gap-5 pb-8 last:pb-0 md:grid-cols-[26px_1fr] md:gap-7"
                    >
                        <div className="relative flex justify-center">
                            <span className="relative z-10 mt-2 h-3 w-3 rounded-full border-2 border-[#a96343] bg-[#eeece5] transition-all duration-500 group-hover:scale-150 group-hover:bg-[#a96343]" />

                            {index !== item.paragraphs.length - 1 && (
                                <span className="absolute top-5 h-full w-px bg-[#d3c9bc] transition-colors duration-500 group-hover:bg-[#a96343]" />
                            )}
                        </div>

                        <p className="text-sm font-light leading-[2] text-[#626057] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#292923] md:text-base">
                            {paragraph}
                        </p>
                    </div>
                ))}
            </div>
        </article>
    );
}

export default function RedPandaExpeditionPage() {
    const [activePacking, setActivePacking] = useState(0);
    const [openPrecaution, setOpenPrecaution] = useState<number | null>(0);
    const previousPacking = () => {
        setActivePacking((current) =>
            current === 0 ? packing.length - 1 : current - 1
        );
    };

    const nextPacking = () => {
        setActivePacking((current) =>
            current === packing.length - 1 ? 0 : current + 1
        );
    };

    const currentPacking = packing[activePacking];

    return (
        <div className="min-h-screen w-full bg-[#f7f5f0] text-[#292923]">
            <Helmet>
                <title>Red Panda Expedition | Red Panda Outpost</title>
                <meta
                    name="description"
                    content="Explore the Red Panda Expedition with guided wildlife experiences and travel information at Red Panda Outpost."
                />
            </Helmet>
            <Navbar />

            <main className="w-full pt-[64px]">
                {/* HERO BANNER */}

                <section className="w-full overflow-hidden">
                    <img
                        src="/images/tour-bg.webp"
                        alt="Red Panda Expedition"
                        fetchPriority="high"
                        className="block h-auto w-full object-contain"
                    />
                </section>


                {/* ITINERARY TIMELINE */}
                <section
                    id="itinerary"
                    className="bg-[#eeece5] px-6 py-20 md:px-12 md:py-28"
                >
                    <div className="mx-auto max-w-6xl">
                        <div className="mb-16 max-w-4xl">
                            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#a96343]">
                                Your journey
                            </p>

                            <h2 className="font-serif text-4xl leading-tight text-[#292923] md:text-6xl">
                                Red Panda Expedition Itinerary Day by Day
                            </h2>

                            <div className="mt-6 h-[2px] w-24 bg-[#a96343]" />
                        </div>

                        <div className="relative">
                            {itinerary.map((item) => (
                                <TimelineItem key={item.day} item={item} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* EXPEDITION DETAILS */}
                <section className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
                    <SectionHeading
                        eyebrow="Plan your stay"
                        title="Red Panda expedition details"
                        description="Everything you need to know for your stay at Red Panda Outpost."
                    />

                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="border border-[#d8d3c8] p-7 md:p-10 transition-all duration-300 ease-in-out hover:border-[#a96343] hover:bg-[#f8f5ee] hover:shadow-lg hover:-translate-y-1">
                            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a96343]">
                                Included in your package
                            </p>

                            <h3 className="mt-4 font-serif text-3xl">
                                Cost Inclusions
                            </h3>

                            <ul className="mt-8 space-y-5">
                                {inclusions.map((item) => (
                                    <li
                                        key={item}
                                        className="flex gap-4 text-sm font-light leading-relaxed text-[#626057]"
                                    >
                                        <span className="text-[#a96343]">✳</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="border border-[#d8d3c8] p-7 md:p-10 transition-all duration-300 ease-in-out hover:border-[#a96343] hover:bg-[#f8f5ee] hover:shadow-lg hover:-translate-y-1">
                            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a96343]">
                                Not included
                            </p>

                            <h3 className="mt-4 font-serif text-3xl">
                                The package cost does not include the following :
                            </h3>

                            <p className="mt-3 text-sm font-light text-[#626057]">
                                The package cost does not include the following:
                            </p>

                            <ul className="mt-8 space-y-5">
                                {exclusions.map((item) => (
                                    <li
                                        key={item}
                                        className="flex gap-4 text-sm font-light leading-relaxed text-[#626057]"
                                    >
                                        <span className="text-[#a96343]">✳</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* PACKING GUIDE - ONE CATEGORY AT A TIME */}


                {/* PACKING GUIDE */}
                <section className="bg-[#eeeae1] px-6 py-20 md:px-12 md:py-28">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-12 max-w-4xl">
                            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#a96343]">
                                Prepare for the wild
                            </p>
                            <h2 className="font-serif text-4xl leading-tight text-[#292923] md:text-5xl">
                                What to carry on your red panda expedition
                            </h2>
                            <p className="mt-5 text-base font-light leading-relaxed text-[#626057] md:text-lg">
                                Since you will be traveling to a remote location on the India-Nepal border with limited road connectivity and amenities outside our homestay, here’s a helpful packing list to refer to before you embark on your Red Panda Expedition.
                            </p>
                        </div>

                        <div className="relative mx-auto max-w-5xl">
                            <div className="flex items-center gap-3 md:gap-8">
                                <button
                                    type="button"
                                    onClick={previousPacking}
                                    aria-label="Previous packing category"
                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#a96343] text-xl text-[#a96343] transition-all duration-300 hover:bg-[#a96343] hover:text-white md:h-12 md:w-12"
                                >
                                    &#8592;
                                </button>

                                <div
                                    key={currentPacking.title}
                                    className="min-w-0 flex-1 rounded-sm border border-[#e1d9cc] bg-[#f8f5ee] px-6 py-8 shadow-[0_12px_40px_rgba(45,38,27,0.07)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(45,38,27,0.11)] motion-safe:animate-[fadeIn_500ms_ease-out] md:px-12 md:py-12"
                                >
                                    <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a96343]">
                                                Packing checklist
                                            </p>
                                            <h3 className="mt-3 font-serif text-3xl text-[#292923] md:text-4xl">
                                                {currentPacking.title}
                                            </h3>
                                        </div>
                                        <span className="text-sm font-medium tracking-[0.2em] text-[#a96343]">
                                            0{activePacking + 1} / 0{packing.length}
                                        </span>
                                    </div>

                                    <div className="space-y-6">
                                        {currentPacking.items.map((item) => (
                                            <div
                                                key={item.text}
                                                className="group flex items-start gap-4 transition-transform duration-300 hover:translate-x-1"
                                            >
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a96343] transition-transform duration-300 group-hover:scale-150 motion-safe:animate-pulse" />
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-sm font-light leading-[1.9] text-[#626057] md:text-base">
                                                        {item.text}
                                                    </p>
                                                    {item.links && (
                                                        <div className="mt-3 flex flex-col items-start gap-3 pl-2">
                                                            {item.links.map((link) => (
                                                                <a
                                                                    key={link.href}
                                                                    href={link.href}
                                                                    target="_blank"
                                                                    rel="noreferrer"
                                                                    className="text-sm leading-relaxed text-[#a96343] underline decoration-[#a96343]/40 underline-offset-4 transition-all duration-300 hover:translate-x-1 hover:text-[#292923]"
                                                                >
                                                                    {link.label}
                                                                </a>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={nextPacking}
                                    aria-label="Next packing category"
                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#a96343] text-xl text-[#a96343] transition-all duration-300 hover:bg-[#a96343] hover:text-white md:h-12 md:w-12"
                                >
                                    &#8594;
                                </button>
                            </div>

                            <div className="mt-8 h-px w-full bg-[#d8d3c8]" />

                            <div className="mt-8 flex items-center justify-center gap-3">
                                {packing.map((group, index) => (
                                    <button
                                        key={group.title}
                                        type="button"
                                        onClick={() => setActivePacking(index)}
                                        aria-label={`Show ${group.title}`}
                                        aria-current={activePacking === index ? 'step' : undefined}
                                        className={`h-2 rounded-full transition-all duration-300 ${activePacking === index
                                            ? 'w-9 bg-[#a96343]'
                                            : 'w-2 bg-[#c8b8a7] hover:bg-[#a96343]'
                                            }`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>


                {/* PRECAUTIONs */}

                {/* PRECAUTIONS FAQ */}
                <section className="bg-[#eeeae1] px-6 py-20 md:px-12 md:py-28">
                    <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

                        {/* LEFT INTRO */}
                        <div className="lg:sticky lg:top-28 lg:self-start">
                            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#a96343]">
                                Travel responsibly
                            </p>

                            <h2 className="font-serif text-4xl leading-tight text-[#292923] md:text-5xl">
                                Precautions and points to keep in mind
                            </h2>

                            <p className="mt-6 max-w-md text-base font-light leading-[1.9] text-[#626057]">
                                Important things to consider when planning your trip to Singalila National Park. Explore these helpful questions before beginning your expedition.
                            </p>

                            <div className="mt-8 h-px w-20 bg-[#a96343]" />

                            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#8b7967]">
                                Helpful information · 07 questions
                            </p>
                        </div>

                        {/* RIGHT FAQ ACCORDION */}
                        <div className="space-y-3">
                            {precautions.map((item, index) => {
                                const isOpen = openPrecaution === index;

                                return (
                                    <div
                                        key={item.title}
                                        className={`overflow-hidden border transition-all duration-500 ${isOpen
                                            ? 'border-[#c9ad96] bg-[#f8f5ee] shadow-[0_10px_30px_rgba(45,38,27,0.06)]'
                                            : 'border-[#d8d0c4] bg-[#f4f0e8] hover:border-[#b98b70]'
                                            }`}
                                    >
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setOpenPrecaution(isOpen ? null : index)
                                            }
                                            aria-expanded={isOpen}
                                            className="flex w-full items-center gap-5 px-5 py-6 text-left md:px-7"
                                        >
                                            <span
                                                className={`font-serif text-xl transition-colors duration-300 ${isOpen ? 'text-[#a96343]' : 'text-[#a49a8d]'
                                                    }`}
                                            >
                                                0{index + 1}
                                            </span>

                                            <span className="flex-1 font-serif text-lg leading-snug text-[#292923] md:text-xl">
                                                {item.title}
                                            </span>

                                            <span
                                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xl transition-all duration-300 ${isOpen
                                                    ? 'rotate-180 border-[#a96343] bg-[#a96343] text-white'
                                                    : 'border-[#d3c5b5] text-[#a96343]'
                                                    }`}
                                            >
                                                {isOpen ? '−' : '+'}
                                            </span>
                                        </button>

                                        <div
                                            className={`grid transition-all duration-500 ease-in-out ${isOpen
                                                ? 'grid-rows-[1fr] opacity-100'
                                                : 'grid-rows-[0fr] opacity-0'
                                                }`}
                                        >
                                            <div className="overflow-hidden">
                                                <div className="ml-[3.7rem] border-t border-[#e1d8cb] px-5 pb-7 pt-5 md:ml-[4.4rem] md:px-7">
                                                    <p className="text-sm font-light leading-[2] text-[#626057] md:text-base">
                                                        {item.text}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                    </div>
                </section>

                <div className="mx-auto h-px w-4/5 bg-[#d8d3c8]" />


                {/* EXPEDITION MAP */}
                <section className="bg-[#eeece5] px-6 py-20 md:px-12 md:py-24">
                    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10">

                        {/* CONTENT TOP */}
                        <div className='text-center'>
                            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a96343]">
                                Explore the region
                            </p>

                            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
                                Red Panda Expedition Map
                            </h2>


                        </div>

                        {/* IMAGE BELOW */}
                        <img
                            src="/images/how-to-reach-map.webp"
                            alt="Red Panda Expedition Map"
                            loading="lazy"
                            className="mx-auto w-full max-w-[600px] border border-[#d8d3c8] object-contain"
                        />

                    </div>
                </section>

                {/* PUGDUNDEE SAFARIS */}

            </main>

            <Footer />
        </div>
    );
}
