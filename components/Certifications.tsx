"use client";

import data from "@/lib/data.json";
import { motion, Variants } from "framer-motion";
import { BadgeCheck } from "lucide-react";

// animation for the container
const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

// animation for each certificate card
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

const Certifications = () => {
  const certifications = data.certifications;

  return (
    <section
      id="certifications"
      className="scroll-mt-24 bg-[#020617] text-white pt-8 pb-24"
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
          <p className="text-teal-400 mb-4">/ 05</p>

          <h2 className="text-4xl md:text-5xl font-serif italic">
            Certifications
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={item}
              className="bg-[#1e293b] p-8
                         hover:shadow-[0_0_25px_rgba(45,212,191,0.35)]
                         hover:scale-[1.02]
                         transition-all duration-300"
            >
              {/* Title along with th icon */}
              <div className="flex items-start gap-4 mb-4">
                <BadgeCheck className="text-teal-400 mt-1" size={20} />

                <h3 className="text-xl font-semibold leading-snug">
                  {cert.title}
                </h3>
              </div>

              {/* Issuer */}
              <p className="text-gray-400 pl-9">
                {cert.issuer}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Certifications;