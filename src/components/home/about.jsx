"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <div id="about">
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-16"
      >
        {/* Left Text */}
        <div className="flex-1 space-y-8">
          <motion.h2
            initial={{ x: -70, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
            className="text-5xl font-extrabold tracking-tight leading-tight"
          >
            About AI Auto Blogger
          </motion.h2>
          <motion.p
            initial={{ x: -70, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
            className="text-lg max-w-xl leading-relaxed text-muted-foreground"
          >
            AI Auto Blogger is a next-gen content automation tool built for
            businesses, marketers, and bloggers who want to scale their content
            creation without hiring a huge team. We blend cutting-edge AI with
            human-like writing quality to ensure every blog is unique,
            SEO-optimized, and ready for publishing.
          </motion.p>
        </div>

        {/* Right image */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{
            delay: 0.7,
            duration: 0.9,
            ease: "easeOut",
            type: "spring",
            stiffness: 80,
            damping: 12,
          }}
          className="flex-1 flex justify-center"
        >
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxrRbWA0lXVo2q_iMLSRwvXm7jv4ZwY-u3Zw&s"
            alt="AI Illustration"
            className="rounded-lg shadow-xl max-w-full w-[450px] h-auto"
            loading="lazy"
            draggable={false}
          />
        </motion.div>
      </motion.section>
    </div>
  );
}
