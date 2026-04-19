"use client";

import data from "@/lib/data.json";
import { motion } from "framer-motion";

const Experience = () => {
  const experiences = data.experience;

  return (
    <section id="experience" className="bg-[#020617] px-2  py-24">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mb-16"
        >
          <p className="text-teal-400 text-sm mb-3">/ 01</p>
          <h2 className="text-4xl md:text-5xl italic text-white">
            Experience
          </h2>
        </motion.div>

        {/* Experience Cards */}
        <div className="space-y-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                delay: index * 0.12,
                duration: 0.4,
                ease: "easeOut",
              }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="p-6 md:p-8 bg-[#0f172a] rounded-2xl border border-gray-800 hover:border-teal-400/40 transition-all duration-300"
            >

              {/* Top Row */}
              <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                <h3 className="text-xl font-semibold text-white">
                  {exp.role}
                </h3>
                <span className="text-sm text-gray-400 mt-2 md:mt-0">
                  {exp.period}
                </span>
              </div>

              {/* Company */}
              <p className="text-teal-400 text-sm mb-3">
                {exp.company} • {exp.location}
              </p>

              {/* Description */}
              <p className="text-gray-400 mb-6 leading-relaxed">
                {exp.description}
              </p>

              {/* Highlights */}
              <div className="flex flex-wrap gap-3">
                {exp.highlights.map((item, i) => (
                  <span
                    key={i}
                    className="text-xs tracking-wide px-3 py-1 bg-teal-400/10 text-teal-400 rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;