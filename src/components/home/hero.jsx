"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

function HeroSection() {
  return (
    <section id="home" className="relative py-32 px-6 max-w-4xl mx-auto text-center">
      {/* Hero content */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-bold mb-6"
      >
        <span
          className="bg-custom-green-gradient
         bg-clip-text text-transparent"
        >
          Create Unique, SEO-Optimized Blogs
        </span>{" "}
        Instantly — Powered by AI
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="text-gray-600 dark:text-gray-300 mb-8 text-lg md:text-xl"
      >
        AI Auto Blogger helps businesses, agencies, and freelancers generate
        plagiarism-free, high-quality blog content with engaging images,
        headlines, meta tags, and more — all in just a few clicks.
      </motion.p>

      <motion.div
        className="flex flex-col sm:flex-row justify-center gap-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.4 }}
      >
        <Button className="rounded-full text-black bg-custom-green-gradient shadow-md transition">
          Start Free Trial
        </Button>
        <Button
          variant="outline"
          className="rounded-full border-gray-300 dark:border-gray-600"
        >
          Request a Demo
        </Button>
      </motion.div>
    </section>
  );
}

export default HeroSection;
