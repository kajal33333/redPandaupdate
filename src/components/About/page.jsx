
import React from "react";
import "./about.css";

const AboutSection = () => {
  return (
    <section className="about-section mt-24 max-w-7xl mx-auto px-6 mb-24">
      <div className="about-container">
        {/* Left Content */}
        <div className="about-content">
          <h1 className="font-serif">
            Red Panda Outpost — Homestay
            Retreat Near Singalila National Park
          </h1>

          <p className="about-welcome text-base font-light leading-relaxed text-stone-dark/70 md:text-lg">
            Welcome to Red Panda Outpost — a quiet refuge in the
            Eastern Himalayas.
          </p>

          <p className="text-base font-light leading-relaxed text-stone-dark/70 md:text-lg">
          Perched on the misty ridges of <strong>Jaubari</strong>, a small village nestled on the <strong>India-Nepal border</strong> near <strong>Singalila National Park, Red Panda Outpost</strong> is an intimate homestay for travelers drawn to the wild, and the starting point for one of the most sought-after <strong>red panda tours in India.</strong> 
          </p>

          <p className="text-base font-light leading-relaxed text-stone-dark/70 md:text-lg">
          The landscape is home to one of the Eastern Himalayas' most elusive and enchanting creatures: the <strong>red panda</strong>. These gentle animals make their homes in the region's high-altitude forests, moving discreetly among the bamboo, rhododendron and oak trees.
          </p>

          <p  className="text-base font-light leading-relaxed text-stone-dark/70 md:text-lg">
          To honor these arboreal inhabitants, and drawing inspiration from the numerous army outposts that stand like quiet sentinels across the remote frontiers of our nation, we have named our homestay <strong>Red Panda Outpost</strong>.
          </p>

          <p  className="text-base font-light leading-relaxed text-stone-dark/70 md:text-lg">
          This remote retreat serves as a gateway to experiencing their world up close, and carries the legacy of the land; it was once a simple wooden teahouse run by a local family, whose roots trace back to Gorkha soldiers.
          </p>

          <p className="text-base font-light leading-relaxed text-stone-dark/70 md:text-lg">
  In the face of vast and remote terrains, soldiers rely on army outposts for rest, comfort, sustenance and shared stories. In the same spirit, Red Panda Outpost is a haven for explorers seeking the wild beauty of Singalila and its contiguous forests. After a day spent on a <strong>red panda tour</strong> through the mist-laden forests in search of a flash of red fur in the treetops, this humble sanctuary offers quiet refuge, and the chance to move with the rhythms of the mountains.
</p>
<p  className="text-base font-light leading-relaxed text-stone-dark/70 md:text-lg">


Guests are greeted with simple comforts like a hot meal, a warm bed, a cosy fire and the company of like minded travelers. Here, instead of simply passing through, you become part of a timeless story, woven into the fabric of this land.
</p>
          {/* Feature Boxes */}
          <div className="about-features">
          <div className="about-feature">
  <span>🌿</span>
  IMMERSIVE SINGALILA FOREST ESCAPES
</div>

<div className="about-feature">
  <span>🐾</span>
  SIGNATURE RED PANDA EXPEDITIONS
</div>

<div className="about-feature">
  <span>🏔️</span>
  SECLUDED JAUBARI MOUNTAIN SETTING
</div>

<div className="about-feature">
  <span>🍲</span>
  WARM LOCAL MOUNTAIN HOSPITALITY
</div>
          </div>
        </div>

        {/* Right Image */}
        <div className="about-visual">
          <div className="about-image-wrapper">
            <img
              src="./images/panda.webp"
              alt="Red panda in the lush forests of the Eastern Himalayas"
              className="about-image"
            />

            <span className="about-image-label">
              WILD INHABITANT
            </span>
          </div>

          {/* Ethical Pledge Card */}
          <div className="about-pledge">
            <h3>
              <span>🛡️</span> ETHICAL HABITAT PLEDGE
            </h3>
            <p>
              Zero spotlighting, regulated expedition groups of
              maximum 4 explorers, and direct funding to Jaubari
              forest corridors.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
