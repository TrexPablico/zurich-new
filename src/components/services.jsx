import React from "react";
import services1 from "../assets/Services/services1.jpg";
import services2 from "../assets/Services/services2.jpg";
import services3 from "../assets/Services/services3.jpg";
import services4 from "../assets/Services/services4.jpg";
import services5 from "../assets/Services/services5.jpg";
import services6 from "../assets/Services/services6.jpg";
import icon1 from "../assets/Services/icon1.png";
import icon2 from "../assets/Services/icon2.png";
import icon3 from "../assets/Services/icon3.png";
import icon4 from "../assets/Services/icon4.png";
import icon5 from "../assets/Services/icon5.png";
import icon6 from "../assets/Services/icon6.png";

const servicesData = [
  { img: services1, icon: icon1, text: "Design & Build" },
  { img: services2, icon: icon2, text: "Structural Works" },
  { img: services3, icon: icon3, text: "Civil Works" },
  { img: services4, icon: icon4, text: "Electrical Works" },
  { img: services5, icon: icon5, text: "Plumbing Works" },
  { img: services6, icon: icon6, text: "Architectural Works" },
];

const Services = () => {
  return (
    <section className="w-full py-16 bg-white">
      <div className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesData.map((service, index) => (
          <div
            key={index}
            className="relative group overflow-hidden rounded-xl shadow-md"
          >
            {/* Image */}
            <img
              src={service.img}
              alt={service.text}
              className="w-full h-[250px] object-cover rounded-xl"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-orange-500/80 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 ease-in-out">
              <img
                src={service.icon}
                alt={service.text}
                className="w-20 h-20 mb-4 object-contain"
              />
              <p className="text-white text-xl font-semibold">{service.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
