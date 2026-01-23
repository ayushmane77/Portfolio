

import React from "react";

const Projects = () => {
  const projects = [
    { name: "Gemini Clone", src: "/gemini.png", link: "https://gemini-clone-gold-mu.vercel.app/" },
    { name: "Movies App", src: "/movies.png", link: "https://movies-app-j95y.vercel.app/" },
    { name: "ThinkPad ", src: "/Thinkpad.png", link: "https://think-pad-frontend.vercel.app/"},
    { name: "News Portal", src: "/News.png", link: "https://github.com/ayushmane77/News-App" },
    { name: "Landing Page", src: "/landingPage.png", link: "https://landing-page-livid-rho-55.vercel.app/" },
    { name: "Real Estate", src: "/reasEstate.png", link: "https://papaya-selkie-ce751e.netlify.app/" },
    
  ];

  return (
    <>
      <section id="projects" className="my-16 px-5 max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h1 className="text-4xl font-bold mb-10 max-md:text-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          --- My Latest Work ---
        </h1>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
          {projects.map((project, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 max-w-[350px]"
            >
              {/* Project Image */}
              {/* <img
                src={project.src}
                alt={project.name}
                className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-110"
              /> */}

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={project.src}
                  alt={project.name}
                  className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </a>

              {/* Gradient Overlay */}
              <div className="absolute pointer-events-none
 inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

              {/* Project Name */}
              <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 text-white text-xl font-semibold opacity-0 group-hover:opacity-100 transition-all duration-500">
                {project.name}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Projects;
