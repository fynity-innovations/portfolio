"use client";

import data from "@/lib/data.json";
import { ExternalLink } from "lucide-react";
import { motion, Variants } from "framer-motion";

// animation for the container
const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

//animation for each of the card
const item: Variants = {
  hidden: { opacity: 0, y: 15, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const Projects = () => {
  const projects = data.projects;

  return (
    <section
      id="projects"
      className="scroll-mt-24 bg-[#020617] text-white pt-3 pb-24"
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6"
      >
        {/* Section Title */}
        <motion.div variants={item} className="mb-16">
          <p className="text-teal-400 mb-4">/ 04</p>

          <h2 className="text-4xl md:text-5xl font-serif italic">
            Featured Projects
          </h2>
        </motion.div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={item}
              className="group bg-[#1e293b] p-8 relative
                         hover:shadow-[0_0_25px_rgba(45,212,191,0.4)]
                         hover:scale-[1.02]
                         transition-all duration-300"
            >
              {/* Link Icon */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-6 right-6 text-gray-400
                           transition-all duration-300
                           group-hover:text-teal-400
                           group-hover:translate-x-1
                           group-hover:-translate-y-1"
              >
                <ExternalLink size={18} />
              </a>

              {/* adding link to Project Title */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <h3
                  className="text-xl font-semibold mb-4
                             group-hover:text-teal-400
                             transition-colors duration-300"
                >
                  {project.title}
                </h3>
              </a>

              {/* Description */}
              <p className="text-gray-300 mb-6">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-3">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="border border-gray-600 text-gray-400 px-3 py-1 text-xs
                               group-hover:border-teal-400
                               group-hover:text-teal-400
                               transition-all duration-300"
                  >
                    {tag.toUpperCase()}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;