import React from "react";
import about from "../assets/About/about1.jpg";

const About = () => {
  return (
    <section className="w-full py-16 bg-gray-50">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        {/* Left Side - Image */}
        <div className="w-full md:w-1/2">
          <img
            src={about}
            alt="About us"
            className="rounded-2xl shadow-lg w-full object-cover"
          />
        </div>

        {/* Right Side - Text */}
        <div className="w-full md:w-1/2 text-gray-800">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">About Us</h2>

          <div className="mb-6">
            <h3 className="text-2xl font-semibold text-orange-600">Mission</h3>
            <p className="mt-2 text-lg leading-relaxed">
              To empower the nation’s infrastructure development by delivering
              exceptional quality and reliable materials, while nurturing
              economic growth and providing sustainable job opportunities for
              our fellow countrymen. We are committed to excellence, innovation
              and integrity in every project we undertake, ensuring the utmost
              satisfaction of our clients.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-orange-600">Vision</h3>
            <p className="mt-2 text-lg leading-relaxed">
              To be the premier provider of quality infrastructure projects in
              the Philippines recognized for our unwavering dedication to
              craftsmanship, efficiency and social responsibility. We envision a
              future where our projects stand as testaments to progress,
              enriching communities and driving sustainable development
              nationwide. Through our passion for excellence and collaborative
              spirit, we aim to leave a lasting legacy of success and prosperity
              for generations to come.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
