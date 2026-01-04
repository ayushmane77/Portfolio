

// import React from "react";

// const Skills = () => {
//   const skills = [
//     { name: "HTML", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
//     { name: "CSS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
//     { name: "TailwindCSS", src: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg" },
//     { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
//     { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
//     { name: "Java", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
//     { name: "SQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
//     { name: "Spring Boot", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
//   ];

//   return (
//     <>
//       <section id="skills" className="mx-auto my-10 px-4 max-w-5xl text-center">
//         {/* Heading */}
//         <h2 className="text-center p-3 font-bold my-5 text-4xl mt-5 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent animate-fadeIn ">---My latest Tech---</h2>
//         <h2 className="text-2xl max-sm:text-2xl font-bold mb-8">
//           I'm currently looking to join a{" "}
//           <strong className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
//             cross-functional
//           </strong>{" "}
//           team that values improving people’s lives through accessible design
//         </h2>

//         {/* Skills Grid */}
//         <div className="flex flex-wrap justify-center gap-10 md:gap-16">
//           {skills.map((skill, index) => (
//             <div
//               key={index}
//               className="flex flex-col items-center group transition-transform duration-300 hover:scale-110"
//             >
//               <div className="relative">
//                 <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-90 blur-xl transition-all duration-500"></div>
//                 <img
//                   src={skill.src}
//                   alt={skill.name}
//                   className="relative z-10 h-16 w-16 md:h-20 md:w-20 object-contain"
//                 />
//               </div>
//               <p className="mt-3 text-gray-700 font-medium">{skill.name}</p>
//             </div>
//           ))}
//         </div>
//       </section>
//     </>
//   );
// };

// export default Skills;

import React from "react";

const Skills = () => {
  const skills = [
    { name: "HTML", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "TailwindCSS", src: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg" },
    { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Java", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
    { name: "SQL", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    { name: "Spring Boot", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },

    // MERN Stack
    { name: "MongoDB", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "Express", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
    { name: "Node.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original-wordmark.svg" },
  ];

  return (
    <section
      id="skills"
      className="mx-auto my-16 px-4 max-w-6xl text-center overflow-hidden"
    >
      {/* Heading */}
      <h2 className="p-3 font-bold text-4xl bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
        --- My Tech Stack ---
      </h2>

      <p className="text-xl mt-4 mb-10 max-w-3xl mx-auto">
        I enjoy working with modern technologies and building scalable,
        user-focused applications.
      </p>

      {/* Carousel */}
      <div className="relative w-full overflow-hidden">
        <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
          {[...skills, ...skills].map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center mx-8 group"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-80 blur-xl transition duration-500"></div>

                <img
                  src={skill.src}
                  alt={skill.name}
                  className="relative z-10 h-16 w-16 md:h-20 md:w-20 object-contain"
                />
              </div>

              <p className="mt-3 font-medium text-gray-700">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

