"use client";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export default function FAQSection() {
  return (
    <section id="faq" className="max-w-4xl mx-auto px-6 py-24">
      <div className="text-center mb-12">
        <h2 className="text-5xl font-extrabold mb-4">Frequently Asked Questions</h2>
        <p className="text-muted-foreground text-lg">
          Answers to common questions about AI Auto Blogger
        </p>
      </div>

      <Accordion type="single" collapsible className="space-y-4">
        <AccordionItem value="item-1" className="rounded-lg border border-border shadow-sm">
          <AccordionTrigger className="text-lg font-semibold px-4 py-3">
            ❓ Do credits reset every month?
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4 text-muted-foreground">
            ✅ Yes, credits reset at the start of each billing cycle.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-2" className="rounded-lg border border-border shadow-sm">
          <AccordionTrigger className="text-lg font-semibold px-4 py-3">
            ❓ Are the AI images copyright safe?
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4 text-muted-foreground">
            ✅ Absolutely. All images are AI-generated and safe for commercial use.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-3" className="rounded-lg border border-border shadow-sm">
          <AccordionTrigger className="text-lg font-semibold px-4 py-3">
            ❓ Can I customize the blog before publishing?
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4 text-muted-foreground">
            ✅ Yes, Agents can edit or refine content before posting.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-4" className="rounded-lg border border-border shadow-sm">
          <AccordionTrigger className="text-lg font-semibold px-4 py-3">
            ❓ Does AI Auto Blogger support multiple languages?
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4 text-muted-foreground">
            ✅ Yes, it supports content generation in multiple languages based on your target audience.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-5" className="rounded-lg border border-border shadow-sm">
          <AccordionTrigger className="text-lg font-semibold px-4 py-3">
            ❓ Can I integrate AI Auto Blogger with my CMS?
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4 text-muted-foreground">
            ✅ Definitely. We provide API access to connect with your CMS seamlessly.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}
