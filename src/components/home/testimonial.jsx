"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  Edit3,
  Layers,
  Image,
  TrendingUp,
  Smile,
} from "lucide-react";

const testimonials = [
  {
    id: 1,
    icon: <MessageCircle className="w-6 h-6 text-indigo-600" />,
    text: "We created over 50 SEO-ready blogs in just 7 days — our rankings skyrocketed! The AI’s ability to understand niche topics is truly impressive.",
    name: "John D.",
    role: "Marketing Manager",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg", // casual shirt, tech-savvy placeholder
  },
  {
    id: 2,
    icon: <Edit3 className="w-6 h-6 text-pink-600" />,
    text: "I save hours every day. The AI generates exactly what I need — from catchy titles to full articles with relevant images.",
    name: "Nazia K.",
    role: "Freelance Blogger",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg", // female with glasses placeholder
  },
  {
    id: 3,
    icon: <Layers className="w-6 h-6 text-blue-600" />,
    text: "Bulk mode is a game-changer for our agency. We can produce content at scale without sacrificing quality.",
    name: "Alex P.",
    role: "Agency Owner",
    avatar: "https://randomuser.me/api/portraits/men/56.jpg", // formal confident male placeholder
  },
  {
    id: 4,
    icon: <Image className="w-6 h-6 text-green-600" />,
    text: "The image generation feature saves us time and boosts creativity. Our blog posts now look stunning with custom AI-created visuals.",
    name: "Meera S.",
    role: "Content Creator",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg", // smiling female placeholder
  },
  {
    id: 5,
    icon: <TrendingUp className="w-6 h-6 text-yellow-600" />,
    text: "Auto Blogger’s SEO suggestions helped my traffic grow by 120%. The AI’s understanding of keywords is spot on.",
    name: "David T.",
    role: "SEO Specialist",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg", // analytical male placeholder
  },
  {
    id: 6,
    icon: <Smile className="w-6 h-6 text-purple-600" />,
    text: "The intuitive UI combined with powerful AI tools makes blogging effortless. Highly recommended for bloggers of all levels.",
    name: "Lina R.",
    role: "Hobby Blogger",
    avatar: "https://randomuser.me/api/portraits/women/81.jpg", // casual young female placeholder
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function TestimonialsSection() {
  return (
    <div id="testimonials" className="bg-slate-50 dark:bg-inherit">
      <section className="max-w-7xl mx-auto px-6 py-24">
      {/* Title & Subtitle */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-3xl mx-auto text-center mb-14"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 dark:text-white mb-4">
          What Our Users Say About Auto Blogger AI
        </h2>
        <p className="text-lg text-muted-foreground">
          Discover how our AI-powered content and image generation tools have
          transformed blogging workflows worldwide.
        </p>
      </motion.div>

      {/* Testimonials Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3"
      >
        {testimonials.map(({ id, icon, text, name, role, avatar }) => (
          <motion.div
            key={id}
            variants={cardVariants}
            className="bg-background rounded-lg p-6 shadow-md flex flex-col space-y-6"
          >
            {/* Icon */}
            <div className="self-start">{icon}</div>

            {/* Text */}
            <p className="text-base leading-relaxed text-foreground">{text}</p>

            {/* User Info */}
            <div className="flex items-center space-x-4 mt-auto pt-4 border-t border-muted">
              <img
                src={avatar}
                alt={`${name} avatar`}
                className="w-12 h-12 rounded-full object-cover"
                loading="lazy"
                draggable={false}
              />
              <div>
                <p className="font-semibold text-foreground">{name}</p>
                <p className="text-sm text-muted-foreground">{role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
    </div>
  );
}
