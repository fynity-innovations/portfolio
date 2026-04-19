"use client";

import { useState } from "react";
import data from "@/lib/data.json";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

const GetInTouch = () => {
  const content = data.getInTouch;

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setSuccess(true);
      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }

    setLoading(false);
  };

  return (
    <section id="getintouch" className="bg-[#020617] px-6 py-24">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-serif italic text-white mb-3">
            {content.heading}
          </h2>
          <p className="text-gray-400">
            {content.subheading}
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="bg-[#0f172a] border border-gray-800 rounded-xl p-10 md:p-12"
        >
          <form onSubmit={handleSubmit} className="space-y-8">

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="text-xs text-gray-400 tracking-widest mb-2 block">
                  {content.form.nameLabel}
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={content.form.namePlaceholder}
                  className="w-full bg-[#020617] border border-gray-700 rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label className="text-xs text-gray-400 tracking-widest mb-2 block">
                  {content.form.emailLabel}
                </label>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={content.form.emailPlaceholder}
                  className="w-full bg-[#020617] border border-gray-700 rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-gray-400 tracking-widest mb-2 block">
                {content.form.subjectLabel}
              </label>
              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder={content.form.subjectPlaceholder}
                className="w-full bg-[#020617] border border-gray-700 rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400"
              />
            </div>

            <div>
              <label className="text-xs text-gray-400 tracking-widest mb-2 block">
                {content.form.messageLabel}
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                placeholder={content.form.messagePlaceholder}
                className="w-full bg-[#020617] border border-gray-700 rounded-md px-4 py-3 text-sm text-white focus:outline-none focus:border-teal-400 resize-none"
              />
            </div>

            {/* Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-black px-6 py-3 rounded-md text-sm font-medium transition"
              >
                <Send size={16} />
                {loading ? "Sending..." : content.form.buttonText}
              </button>
            </div>

            {/* Success Message */}
            {success && (
              <p className="text-green-400 text-sm mt-4">
                Message sent successfully!
              </p>
            )}

          </form>
        </motion.div>

        {/* Footer */}
        <div className="border-t border-gray-800 mt-20 pt-8 text-center">
        <p className="text-sm tracking-wide text-gray-500">
          
          <span className="text-teal-400 font-medium">
            {data.contact.footerName}
          </span>

          <span className="mx-2 text-gray-600">·</span>

          <span>
            {data.contact.footerText}
          </span>

        </p>
      </div>

      </div>
    </section>
  );
};

export default GetInTouch;