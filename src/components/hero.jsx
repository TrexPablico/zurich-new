import React from "react";
import hero from "../assets/Hero/hero.jpg";

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen">
      {/* Background image */}
      <img
        src={hero}
        alt="Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-500/50 to-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
          Building Dreams, <br /> Brick by Brick
        </h1>
        <p className="mt-6 max-w-2xl text-lg md:text-xl text-white">
          Since 2017, we've grown from supplying Electrical Materials and Steel
          to contractors to seizing opportunities to build our own projects and
          create jobs for our fellow Filipinos. We're committed to building the
          backbone of the economy, one project at a time.
        </p>
        <button className="mt-8 px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition">
          View Projects
        </button>
      </div>
    </section>
  );
};

export default Hero;
