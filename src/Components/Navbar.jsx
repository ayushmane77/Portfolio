
// import React, { useState } from "react";
// import { Menu, X } from "lucide-react"; // for icons

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleMenu = () => setIsOpen(!isOpen);

//   return (
//     <>
//       <nav className="mx-auto px-5 py-4 shadow-sm">
//         <div className="flex justify-between items-center">
//           {/* Logo */}
//           <h2 className="text-3xl font-bold font-sans inline-block bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
//             Ayush
//           </h2>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex gap-6 text-lg font-medium text-gray-700">
//             {/* <span className="hover:text-purple-600 cursor-pointer hover:underline">Home</span> */}
//             <span className="hover:text-purple-600 cursor-pointer ">About me</span>
//             <span className="hover:text-purple-600 cursor-pointer ">My tech</span>
//             <span className="hover:text-purple-600 cursor-pointer ">Services</span>
//             <span className="hover:text-purple-600 cursor-pointer ">Contact</span>
//           </div>

//           {/* Connect button (always visible on desktop) */}
//           <button className="hidden md:block h-12 px-6 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-yellow-400 text-white font-semibold rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300">
//             Connect with me
//           </button>

//           {/* Mobile menu icon */}
//           <div className="md:hidden flex items-center">
//             <button onClick={toggleMenu}>
//               {isOpen ? <X size={28} /> : <Menu size={28} />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {isOpen && (
//           <div className="md:hidden mt-4 flex flex-col gap-4 text-lg font-medium text-gray-700">
//             <span className="hover:text-purple-600 cursor-pointer">Home</span>
//             <span className="hover:text-purple-600 cursor-pointer">About me</span>
//             <span className="hover:text-purple-600 cursor-pointer">Services</span>
//             <span className="hover:text-purple-600 cursor-pointer">Contact</span>
//             <button className="h-12 px-6 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-yellow-400 text-white font-semibold rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300">
//               Connect with me
//             </button>
//           </div>
//         )}
//       </nav>
//     </>
//   );
// };

// export default Navbar;


import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  // 🔥 Function to scroll smoothly to a section
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsOpen(false); // close mobile menu after click
    }
  };

  return (
    <>
      <nav className="mx-auto px-5 py-4 shadow-sm sticky top-0  backdrop-blur-md z-50">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <h2
            
            className="text-3xl font-bold font-sans inline-block bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent cursor-pointer"
          >
            Ayush
          </h2>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6 text-lg font-medium text-white">
            <span
              onClick={() => scrollToSection("hero")}
              className="hover:text-purple-600 cursor-pointer transition-colors"
            >
              About Me
            </span>

            <span
              onClick={() => scrollToSection("skills")}
              className="hover:text-purple-600 cursor-pointer transition-colors"
            >
              My Tech
            </span>

            
            <span
              onClick={() => scrollToSection("projects")}
              className="hover:text-purple-600 cursor-pointer transition-colors"
            >
              Projects
            </span>
            <span
              onClick={() => scrollToSection("contacts")}
              className="hover:text-purple-600 cursor-pointer transition-colors"
            >
              Contact
            </span>
          </div>

          {/* Connect button */}
          <button
            onClick={() => scrollToSection("contacts")}
            className="hidden md:block h-12 px-6 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-yellow-400 text-white font-semibold rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300"
          >
            Connect with me
          </button>

          {/* Mobile menu icon */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 flex flex-col gap-4 text-lg font-medium text-gray-700">
            <span
              onClick={() => scrollToSection("skills")}
              className="hover:text-purple-600 cursor-pointer"
            >
              My Tech
            </span>
            <span
              onClick={() => scrollToSection("projects")}
              className="hover:text-purple-600 cursor-pointer"
            >
              Projects
            </span>
            <span
              onClick={() => scrollToSection("contact")}
              className="hover:text-purple-600 cursor-pointer"
            >
              Contact
            </span>
            <button
              onClick={() => scrollToSection("contact")}
              className="h-12 px-6 bg-gradient-to-r from-fuchsia-500 via-purple-500 to-yellow-400 text-white font-semibold rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300"
            >
              Connect with me
            </button>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
