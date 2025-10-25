"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Micro Plan",
    price: "Publish up to 10 posts/month",
    features: [
      "Perfect for solo bloggers and hobbyists",
      "AI-powered content generation with SEO optimization",
      "Basic analytics dashboard",
      "Includes 5 free credits every month",
    ],
  },
  {
    name: "Pro Plan",
    price: "Publish up to 50 posts/month",
    features: [
      "Ideal for small teams & growing blogs",
      "Advanced AI writing with custom tone & style",
      "Priority customer support",
      "Detailed SEO reports & keyword recommendations",
      "50 free credits included monthly",
    ],
  },
  {
    name: "Enterprise Plan",
    price: "Fully customized for agencies & large businesses",
    features: [
      "Unlimited blog posts & content types",
      "Dedicated account manager & onboarding",
      "Advanced CMS, CRM, & marketing integrations",
      "Real-time analytics & team collaboration",
      "Flexible billing & credit packages",
    ],
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="max-w-7xl mx-auto px-6 py-24">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-4xl md:text-5xl font-extrabold mb-12 text-center"
      >
        Flexible Pricing Plans Designed to Fit Every Blogger’s Needs
      </motion.h2>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid gap-8 md:grid-cols-3"
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
          hidden: {},
        }}
      >
        {plans.map(({ name, price, features }, i) => (
          <motion.div
            key={name}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="border rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow flex flex-col"
          >
            <h3 className="text-2xl font-semibold mb-4">{name}</h3>
            <p className="text-sm text-muted-foreground mb-6">{price}</p>
            <ul className="flex-1 space-y-3 mb-6 list-disc list-inside text-muted-foreground text-sm">
              {features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            <Button
              variant="outline"
              className="mt-auto self-start"
              aria-label={`Select ${name}`}
            >
              Choose {name}
            </Button>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 1 }}
        className="mt-16 max-w-3xl mx-auto text-center text-muted-foreground text-base leading-relaxed"
      >
        <p className="mb-4 font-semibold">💡 How It Works:</p>
        <p>
          All plans use a secure credit system — purchase credits via Stripe,
          then redeem them to generate blog posts instantly. Buy more credits
          anytime to scale your content effortlessly without worrying about
          monthly limits.
        </p>
        <p className="mt-8 font-semibold">
          Bonus Features Included Across All Plans:
        </p>
        <ul className="list-disc list-inside space-y-2 mt-3">
          <li>24/7 Customer Support</li>
          <li>Regular feature updates with cutting-edge AI improvements</li>
          <li>Mobile-friendly dashboard and content management</li>
          <li>Unlimited users and roles (Pro & Enterprise)</li>
          <li>GDPR and CCPA compliant data privacy standards</li>
        </ul>

        <Button className="mt-10 mx-auto bg-custom-green-gradient text-black" size="lg">
          Start Creating Today
        </Button>

        <p className="mt-6 text-sm text-muted-foreground italic">
          Choose the plan that fits your blogging ambitions and start creating
          compelling content today — effortless, scalable, and smart.
        </p>
      </motion.div>
    </section>
  );
}
