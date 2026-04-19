"use client";

import { motion, Variants } from "framer-motion";
import data from "@/lib/data.json";

// animation for the Container
const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

//animation for the items
const item: Variants = {
  hidden: { opacity: 0, y: 15 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const Hero = () => {
  const hero = data.hero;

  return (
    <section className="relative bg-[#020617] text-white pt-32 pb-8 overflow-hidden">

      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative max-w-7xl mx-auto px-6"
      >

        {/* Availability */}
        <motion.p
          variants={item}
          className="text-teal-400 mb-6 flex items-center gap-2"
        >
          <span className="w-2 h-2 bg-teal-400 rounded-full"></span>
          {hero.availability}
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={item}
          className="text-5xl md:text-6xl font-serif italic mb-4"
        >
          {hero.name}
        </motion.h1>

        {/* Role */}
        <motion.h2
          variants={item}
          className="text-xl text-gray-400 mb-6"
        >
          {hero.role}
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={item}
          className="max-w-2xl text-gray-300 mb-8"
        >
          {hero.description}
        </motion.p>

        {/* Buttons */}
        <motion.div variants={item} className="flex gap-4 mb-16">
          
          {/* Primary button */}
          <a href="#getintouch">
            <button className="px-6 py-3 bg-teal-400 text-black font-medium 
                              hover:bg-transparent hover:text-teal-400 
                              hover:border hover:border-teal-400 
                              transition-all duration-300">
              {hero.buttons.primary}
            </button>
          </a>

          {/* Secondary button */}
          <a
            href="#projects"
            className="inline-flex items-center justify-center px-6 py-3 border border-teal-400 text-teal-400 
                      hover:bg-teal-400 hover:text-black 
                      transition-all duration-300"
          >
            {hero.buttons.secondary}
          </a>

        </motion.div>

        {/* Stat cards */}
        <motion.div
          variants={container}
          className="grid sm:grid-cols-2 md:grid-cols-4 gap-6"
        >
          {hero.stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={item}
              className="bg-[#1e293b] p-6 border-l-2 border-teal-400 
                         hover:shadow-[0_0_20px_rgba(45,212,191,0.4)]
                         transition-all duration-300"
            >
              <h3 className="text-2xl text-teal-400 mb-2">
                {stat.value}
              </h3>
              <p className="text-gray-400 text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </motion.div>
    </section>
  );
};

export default Hero;