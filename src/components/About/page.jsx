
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
            Perched on the misty ridges of <strong>Jaubari</strong>,
            a peaceful settlement nestled on the high India-Nepal
            border near <strong>Singalila National Park</strong>,
            Red Panda Outpost is an intimate eco-retreat tailored
            for travelers drawn to untouched nature, high-altitude
            stillness, and world-renowned red panda conservation
            expeditions in India.
          </p>

          <p className="text-base font-light leading-relaxed text-stone-dark/70 md:text-lg">
            This misty landscape is home to one of the Eastern
            Himalayas’ most elusive and enchanting creatures: the
            red panda. These gentle, arboreal animals thrive in
            high-altitude forests, moving discreetly among
            old-growth bamboo, mossy rhododendron, and towering
            oak trees.
          </p>

          <p  className="text-base font-light leading-relaxed text-stone-dark/70 md:text-lg">
            To honor these shy forest inhabitants and drawing
            inspiration from the historic army outposts stationed
            across our remote frontiers, we have named our homestay
            <strong> Red Panda Outpost</strong>. Once a simple
            wooden teahouse stewarded by a local family with roots
            tracing to Gorkha soldiers, this humble sanctuary
            carries forward the spirit of shelter, hot sustenance,
            and shared tales by the fire.
          </p>

          <blockquote className="about-quote">
            “Guests are greeted with simple comforts like a hot
            wholesome meal, a warm down-featherbed, a cosy fire
            and the company of like-minded travelers. Here, you do
            not simply pass through; you become part of a timeless
            mountain story.”
          </blockquote>

          {/* Feature Boxes */}
          <div className="about-features">
            <div className="about-feature">
              <span>⛰️</span>
              DIRECT BORDER RIDGE TRAILHEADS
            </div>

            <div className="about-feature">
              <span>🔥</span>
              HISTORIC WOODEN BUKHARI HEARTH
            </div>

            <div className="about-feature">
              <span>🌱</span>
              FARM-TO-TABLE ALPINE GASTRONOMY
            </div>

            <div className="about-feature">
              <span>🍃</span>
              STRICT ZERO-PLASTIC SANCTUARY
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
