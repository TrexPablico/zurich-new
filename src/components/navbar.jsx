import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
import logo from "../assets/Navbar/logo.png";
import menu from "../assets/Navbar/menu.png";
import exit from "../assets/Navbar/exit.png";

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  // Menu items array
  const navLinks = [
    { name: "Home", to: "hero", offset: 0 },
    { name: "About", to: "about", offset: -200 },
    { name: "Projects", to: "projects", offset: -270 },
    { name: "Services", to: "services", offset: -270 },
  ];

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 800);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll); // cleanup
  }, []);

  const toggleMenu = () => setMobileMenu(!mobileMenu);

  return (
    <nav
      className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 py-3 z-10 transition-colors duration-500 ${
        sticky ? "bg-[#e6a037]" : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <img
        src={logo}
        alt="Logo"
        className="w-[240px] max-w-[60%] md:w-[140px]"
      />

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center space-x-8 text-black font-medium">
        {navLinks.map((link, idx) => (
          <li key={idx}>
            <Link
              to={link.to}
              smooth={true}
              offset={link.offset}
              duration={800}
              className="cursor-pointer hover:text-[#e6a037] transition"
            >
              {link.name}
            </Link>
          </li>
        ))}
        <li>
          <Link
            to="contact"
            smooth={true}
            duration={800}
            className="bg-[#e6a037] text-white px-4 py-2 rounded-lg hover:bg-[#cf8f2f] transition cursor-pointer"
          >
            Contact Us
          </Link>
        </li>
      </ul>

      {/* Mobile Menu Icon */}
      <img
        src={menu}
        alt="menu icon"
        className="w-8 md:hidden cursor-pointer"
        onClick={toggleMenu}
      />

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-[250px] bg-gradient-to-b from-[#e6a037]/90 to-white/90 pt-20 transform transition-transform duration-500 ${
          mobileMenu ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
      >
        {/* Close Button */}
        <img
          src={exit}
          alt="close"
          className="absolute top-5 right-5 w-6 cursor-pointer"
          onClick={toggleMenu}
        />

        <ul className="flex flex-col space-y-6 pl-10 text-lg font-medium">
          {navLinks.map((link, idx) => (
            <li key={idx}>
              <Link
                onClick={toggleMenu}
                to={link.to}
                smooth={true}
                offset={link.offset}
                duration={800}
                className="cursor-pointer hover:text-[#e6a037]"
              >
                {link.name}
              </Link>
            </li>
          ))}
          <li>
            <Link
              onClick={toggleMenu}
              to="contact"
              smooth={true}
              duration={800}
              className="bg-[#e6a037] text-white px-4 py-2 rounded-lg hover:bg-[#cf8f2f] transition cursor-pointer"
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
