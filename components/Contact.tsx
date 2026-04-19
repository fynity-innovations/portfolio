"use client";

import data from "@/lib/data.json";
import { Mail, Phone, Globe, User } from "lucide-react";
import { motion } from "framer-motion";

const iconMap: any = {
  EMAIL: Mail,
  PHONE: Phone,
  LINKEDIN: Globe,
  GITHUB: User,
};

export default function Contact() {
  const contact = data.contact;

  return (
    <section id="contact" className="py-24 px-6 bg-[#020617]">
      <div className="max-w-5xl mx-auto text-center">

        {/* Heading */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-cyan-400 text-sm mb-3"
        >
          / 06
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl italic mb-6"
        >
          {contact.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-gray-400 max-w-2xl mx-auto mb-14"
        >
          {contact.description}
        </motion.p>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-6 text-left">
          {contact.items.map((item, index) => {
            const Icon = iconMap[item.type];

            return (
              <motion.a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"

                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}

                whileHover={{
                  scale: 1.03,
                  y: -5
                }}

                className="group flex items-center gap-5 p-6 bg-[#1e293b]/80 border border-transparent hover:border-cyan-400/40 rounded-xl transition-all duration-300"
              >
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.2 }}
                  className="text-cyan-400"
                >
                  <Icon size={28} />
                </motion.div>

                {/* Text */}
                <div>
                  <p className="text-gray-400 text-sm tracking-widest">
                    {item.type}
                  </p>
                  <p className="text-white text-lg group-hover:text-cyan-300 transition">
                    {item.value}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Availability */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-cyan-400 text-sm tracking-widest"
        >
          • {contact.availability}
        </motion.p>
      </div>
    </section>
  );
}