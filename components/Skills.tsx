"use client";

import { motion, Variants } from "framer-motion";
import data from "@/lib/data.json";

// Container
const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

// animation for the Item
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

const Skills = () => {
  const skills = data.skills;

  return (
    <section
      id="skills"
      className="scroll-mt-24 bg-[#020617] text-white pt-11 pb-31"
    >
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6"
      >

        {/* Title */}
        <motion.div variants={item} className="mb-16">
          <p className="text-teal-400 mb-4">/ 03</p>

          <h2 className="text-4xl md:text-5xl font-serif italic">
            Skills & Expertise
          </h2>
        </motion.div>

        {/*domain based skill Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={item}
              className="bg-[#1e293b] p-8 
                         hover:shadow-[0_0_20px_rgba(45,212,191,0.4)]
                         hover:scale-[1.03]
                         transition-all duration-300"
            >

              {/* Title */}
              <h3 className="text-teal-400 mb-6 tracking-widest">
                {skill.title}
              </h3>

              {/* List of items for each skill card*/}
              <ul className="space-y-4">
                {skill.items.map((it, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <span className="w-2 h-2 bg-teal-400 rounded-full"></span>
                    {it}
                  </li>
                ))}
              </ul>

            </motion.div>
          ))}
        </div>

      </motion.div>
    </section>
  );
};

export default Skills;