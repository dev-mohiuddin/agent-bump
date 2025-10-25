"use client";

import React from "react";
import { motion } from "framer-motion";
import { CreditCard, Crown, ImageIcon, Key, Layers, ShieldCheck, Sparkles, Zap } from "lucide-react";

const features = [
  {
    title: "Plagiarism-Free Content",
    description: "All blog posts are unique and AI-written from scratch.",
    icon: Sparkles,
  },
  {
    title: "SEO-Ready",
    description: "Automatically generates meta tags, headings, and keyword-rich content.",
    icon: Zap,
  },
  {
    title: "AI-Generated Images",
    description: "Every blog comes with a contextually relevant, copyright-safe image.",
    icon: ImageIcon,
  },
  {
    title: "Credit System with Stripe Integration",
    description: "Purchase credits securely to generate content.",
    icon: CreditCard,
  },
  {
    title: "Role-Based Access",
    description: "Super Admin (owner), Org Admin (manager), Agent (content creator).",
    icon: Crown,
  },
  {
    title: "Bulk Blog Generation",
    description: "Generate multiple posts at once with batch mode.",
    icon: Layers,
  },
  {
    title: "Keyword + Niche Control",
    description: "Precise targeting for your audience.",
    icon: Key,
  },
];

function FeaturesSection() {
  return (
    <div className="w-full bg-slate-50 dark:bg-inherit">
      <section id="features" className="relative py-24 px-6 max-w-7xl mx-auto">
     
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-12"
      >
        Why Choose AI Auto Blogger?
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
      >
        {features.map(({ title, description, icon: Icon }) => (
          <motion.div
            key={title}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <div className="p-6 rounded-2xl border border-white/20 dark:border-white/10 bg-white/30 dark:bg-white/10 backdrop-blur-lg shadow-xl hover:shadow-2xl transition">
              <div className="flex justify-center mb-4">
                <Icon className="w-10 h-10 text-gray-800 dark:text-white" />
              </div>
              <h3 className="font-bold text-lg text-center text-gray-900 dark:text-white mb-2">
                {title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-center text-sm">
                {description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
    </div>
  );
}

export default FeaturesSection;
