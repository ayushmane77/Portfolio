
import React from "react";

const Hero = () => {

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsOpen(false); // close mobile menu after click
    }
  };
  return (
    <>
      <section id="hero" className="flex flex-col justify-center items-center text-center mx-auto max-w-4xl my-10 px-4 gap-8">
        {/* Profile Image */}
        <div className="relative group">
          {/* Gradient Aura (appears on hover) */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500 via-pink-500 to-yellow-400 opacity-0 group-hover:opacity-90 blur-2xl transition-all duration-500"></div>

          {/* Profile Image */}
          <img
            className="relative z-10 h-52 w-52 rounded-full mx-auto object-cover transition-transform duration-500 group-hover:scale-110"
            src="/image1.png"
            alt="Profile"
          />
        </div>

        {/* Heading */}
        <h1 className="font-bold text-5xl max-sm:text-3xl leading-snug">
          <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            I'm Ayush Mane.
          </span>{" "}
          <br />
          A passionate Frontend Developer based in India.
        </h1>

        {/* Description */}
        <p className="text-gray-600 max-w-2xl">
          I’m a frontend developer with a passion for crafting intuitive, dynamic, and responsive web experiences. I love building
          applications that merge elegant design with clean, maintainable code.
        </p>

        {/* Buttons */}
        <div className="flex justify-center flex-wrap gap-4 mt-2">
          <button onClick={() => scrollToSection("contacts")} className="px-6 py-3 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-yellow-400 text-white font-semibold rounded-2xl shadow-md hover:scale-105 transition-transform duration-300">
            Connect with me
          </button>

          <a
            href="/Resume.pdf"
            download="Ayush_Mane_Resume.pdf"
            className="px-6 py-3 border-2 border-purple-400 text-purple-600 font-semibold rounded-2xl hover:bg-purple-50 transition-colors duration-300"
          >
            My Resume
          </a>

        </div>
      </section>
    </>
  );
};

export default Hero;
