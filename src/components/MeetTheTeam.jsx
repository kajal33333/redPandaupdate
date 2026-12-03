

import React from "react";

const teamMembers = [
  {
    name: "Yashojeet Bundela",
    
    image: "/images/yashojeet.webp",
    description:
      "Yashojeet is a graduate from the first batch of PRONAT (Professional Naturalist Training Program) held in 2018. Over the years, he has worked in several national parks and tiger reserves across India. As a part of the Pugdundee team, he has travelled to many wildlife destinations throughout the country. Currently, he is posted as a manager cum naturalist at Red Panda Outpost, Jaubari, Nepal. As a nature lover, Yashojeet is deeply curious and enthusiastic about learning more about mountain wildlife, especially the red panda, as well as birds.",
  },
  {
    name: "Sagar",
  
    image: "/images/sagar.webp",
    description:
      "Sagar BK is an experienced naturalist from Nepal, and his village is adjoining the renowned Chitwan National Park. With a strong background in wildlife conservation and nature interpretation, he brings in-depth knowledge of flora and fauna, enriching guest experiences through insightful and engaging guidance. Sagar is an experienced birding guide and even when not guiding guests enjoys birding to the fullest.",
  },
  {
    name: "Sandeep Tamang",
   
    image: "/images/sandeep.webp",
    description:
      "Sandeep was born and brought up in Maneybhanjyang, Darjeeling—popularly known as the Land of Landovers and the gateway to Singalila National Park and Sandakphu. He is a highly skilled chef with expertise in a wide range of cuisines including traditional Nepali food. Sandeep began his culinary career in 2008 and has worked in several places in India.In April 2025, he joined Pugdundee Safaris and was posted at Red Panda Outpost, Jaubari, located very close to his birthplace.",
  },
];

const MeetTheTeam = () => {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">

        
{/* Heading */}
<div className="mb-12 text-center">
  <h2 className="font-serif text-4xl md:text-5xl text-stone-dark leading-tight mb-6 font-medium">
    Meet the Team
  </h2>
  <div className="w-16 h-px bg-rust-400 mx-auto mb-6" />
</div>

        {/* Team Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              tabIndex={0}
              className="group relative h-[480px] cursor-pointer overflow-hidden rounded-2xl bg-[#172b20] outline-none focus-visible:ring-4 focus-visible:ring-[#c51e4a]/60 md:h-[540px]"
            >
              <img
                src={member.image}
                alt={member.name}
                loading="lazy"
                className="h-full w-full object-cover object-center transition duration-700 ease-out group-hover:scale-105 group-focus:scale-105 motion-reduce:transition-none"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 transition-opacity duration-300 group-hover:opacity-0 group-focus:opacity-0">
                <h3 className="font-serif text-2xl font-bold text-white">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-white/80">{member.role}</p>
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f1d15] via-[#0f1d15]/80 via-45% to-transparent to-80% opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus:opacity-100 motion-reduce:transition-none" />

              <div className="absolute inset-0 flex translate-y-4 flex-col justify-end p-7 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100 motion-reduce:transition-none">
                <span className="mb-5 block h-1 w-12 rounded-full bg-[#c51e4a]" />
                <h3 className="font-serif text-3xl font-bold text-white">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#ef9a9a]">
                  {member.role}
                </p>
                <p className="mt-4 text-sm leading-6 text-white/90">
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default MeetTheTeam;
