"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "EXPERIENCE", id: "experience" },
  { name: "SKILLS", id: "skills" },
  { name: "PROJECTS", id: "projects" },
  { name: "CERTIFICATIONS", id: "certifications" },
  { name: "CONTACT", id: "contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      let current = "";

      navItems.forEach((item) => {
        const section = document.getElementById(item.id);
        if (section) {
          const sectionTop = section.offsetTop - 120;
          if (window.scrollY >= sectionTop) {
            current = item.id;
          }
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] bg-[#020617]/90 backdrop-blur-md text-white border-b border-gray-800">
      
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-teal-400 font-semibold tracking-widest text-lg">
          DATA.ANALYST
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-sm tracking-wide">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`px-3 py-2 rounded-full transition-all duration-300
                  ${
                    active === item.id
                      ? "text-teal-400 bg-teal-400/10 shadow-[0_0_10px_rgba(45,212,191,0.6)]"
                      : "hover:text-teal-400 hover:bg-teal-400/10 hover:shadow-[0_0_10px_rgba(45,212,191,0.5)]"
                  }
                `}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="p-2 rounded-full hover:bg-teal-400/10 hover:shadow-[0_0_10px_rgba(45,212,191,0.6)] transition">
            {isOpen ? (
              <X size={20} className="text-white" />
            ) : (
              <Menu size={20} className="text-white" />
            )}
          </div>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#020617] px-6 pb-6 border-t border-gray-800">
          <ul className="flex flex-col gap-5 text-sm tracking-wide mt-4">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setIsOpen(false)}
                  className={`block transition-all duration-300
                    ${
                      active === item.id
                        ? "text-teal-400"
                        : "hover:text-teal-400"
                    }
                  `}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;