"use client";

import React from "react";
import { motion } from "framer-motion";

const steps = [
  "Super Admin sets up the organization, adds Org Admins.",
  "Org Admins recruit and manage Agents.",
  "Agents buy credits securely via Stripe.",
  "Agents enter topic, niche, or keywords.",
  "AI generates the full blog: title, headings, tags, body, and images.",
  "Agents review, edit (if needed), and publish.",
];

function HowItWorksSection() {
  return (
    <section className="relative py-24 px-6 max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-12"
      >
        How AI Auto Blogger Works
      </motion.h2>

      <div className="relative">
        {/* Vertical neon line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-custom-green-gradient shadow-lg rounded-full" />

        <div className="flex flex-col gap-12">
          {steps.map((text, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative flex items-center"
            >
              {/* Badge */}
              <div className="flex-shrink-0 z-10">
                <div className="bg-custom-green-gradient text-black rounded-full w-10 h-10 flex items-center justify-center font-bold shadow-md">
                  {index + 1}
                </div>
              </div>

              {/* Line connector */}
              <div className="flex-1 ml-6">
                <div className="p-4 rounded-xl bg-white/30 dark:bg-white/10 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-md">
                  <p className="text-gray-700 dark:text-gray-300 text-sm md:text-base">{text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;
