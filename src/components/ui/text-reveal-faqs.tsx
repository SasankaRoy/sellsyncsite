'use client'

import { useState } from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Link } from 'react-router-dom'
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, CircleHelp, Headphones, PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type FaqCategory = "General" | "Setup & Training" | "Pricing" | "Features" | "Hardware & Security";

const FAQ_CATEGORIES: ("All" | FaqCategory)[] = ["All", "General", "Setup & Training", "Pricing", "Features", "Hardware & Security"];

const CATEGORY_OF: Record<string, FaqCategory> = {
  "item-1": "General", "item-2": "General", "item-3": "General", "item-4": "General",
  "item-5": "Setup & Training", "item-11": "Setup & Training", "item-12": "Setup & Training", "item-18": "Setup & Training",
  "item-9": "Pricing", "item-10": "Pricing",
  "item-7": "Features", "item-13": "Features", "item-14": "Features", "item-15": "Features", "item-16": "Features", "item-17": "Features",
  "item-6": "Hardware & Security", "item-8": "Hardware & Security",
};

const HELP_LINKS = [
  { icon: BookOpen, title: "User Guides", text: "Step-by-step setup and how-to guides.", to: "/user-guides" },
  { icon: PlayCircle, title: "Video Tutorials", text: "Watch SellSync in action.", to: "/video-tutorials" },
  { icon: Headphones, title: "Contact Support", text: "Talk to a real person on our team.", to: "/contact" },
];


export default function FAQs() {
  const faqItems = [
    {
      id: 'item-1',
      question: 'What is SellSync POS?',
      answer: 'SellSync POS is a modern, cloud-powered point-of-sale system designed specifically for USA retail stores. It provides comprehensive inventory management, sales tracking, and customer analytics to help businesses grow efficiently.',
    },
    {
      id: 'item-2',
      question: 'Which types of retail stores does SellSync support?',
      answer: 'SellSync works seamlessly with liquor stores, convenience stores, smoke and vape shops, grocery stores, gas stations and general retail stores. Our system adapts to your specific industry needs and workflows.',
    },
    {
      id: 'item-3',
      question: 'Can I customize SellSync for my store?',
      answer: 'Yes! SellSync is fully customizable with branded receipts, custom pricing rules, store-specific configurations, and flexible reporting. You can adapt the system to match your unique business requirements.',
    },
    {
      id: 'item-4',
      question: 'Does SellSync integrate with third-party tools?',
      answer: 'Absolutely. SellSync includes ready-to-use integrations with popular payment processors, accounting software, inventory systems, and e-commerce platforms, making it easy to connect your entire retail ecosystem.',
    },
    {
      id: 'item-5',
      question: 'Is there documentation and support available?',
      answer: 'Yes, SellSync comes with comprehensive documentation, video tutorials, and live training sessions. Our dedicated support team is available 24/7 to help you implement and optimize your POS system.',
    },
    {
      id: 'item-6',
      question: 'How secure is my data with SellSync?',
      answer: 'All data is encrypted using bank-level security and stored in secure cloud infrastructure. We comply with PCI DSS standards and implement multiple layers of protection for your customer and business data.',
    },
    {
      id: 'item-7',
      question: 'Can I manage multiple store locations?',
      answer: 'Yes. The Pro and Enterprise plans include centralized management for multi-location businesses with real-time inventory sync across all stores, unified reporting, and location-specific configurations.',
    },
    {
      id: 'item-8',
      question: 'What hardware does SellSync support?',
      answer: 'SellSync works with a wide range of POS hardware including barcode scanners, receipt printers, cash drawers and label printers. We also offer our own complete hardware packages.',
    },
    {
      id: 'item-9',
      question: 'How much does SellSync cost?',
      answer: 'SellSync offers flexible monthly plans for one store or many. See our pricing page for current plans and prices. Hardware packages are available separately or as bundled solutions. Contact our sales team for a custom quote.',
    },
    {
      id: 'item-10',
      question: 'Is there a free trial available?',
      answer: 'Yes! We offer a 14-day free trial with full access to all features. No credit card required to start. Our onboarding team will guide you through setup and answer any questions during your trial period.',
    },
    {
      id: 'item-11',
      question: 'How long does implementation take?',
      answer: 'Most stores are up and running within 2-4 hours. Our implementation includes data migration, hardware setup, staff training, and ongoing support. Complex multi-location setups may take 1-2 weeks.',
    },
    {
      id: 'item-12',
      question: 'What kind of training is provided?',
      answer: 'We provide comprehensive training including live onboarding sessions, video tutorials, detailed documentation, and ongoing support. Training covers daily operations, advanced features, and best practices for your specific industry.',
    },
    {
      id: 'item-13',
      question: 'Can I use SellSync on mobile devices?',
      answer: 'Yes. The SellSync mobile app is included with the Enterprise plan and available as an add-on on other plans. Use it to manage inventory and check reports from anywhere.',
    },
    {
      id: 'item-14',
      question: 'What happens if I lose internet connection?',
      answer: 'SellSync includes offline mode capabilities. You can continue processing transactions, and all data will sync automatically when the connection is restored. Critical operations continue uninterrupted during brief outages.',
    },
    {
      id: 'item-15',
      question: 'How do I handle returns and refunds?',
      answer: 'SellSync makes returns simple with built-in return processing, automatic inventory adjustments, and refund tracking. You can process returns at any register with proper authorization and maintain detailed return history.',
    },
    {
      id: 'item-16',
      question: 'Can I track employee performance?',
      answer: 'Yes! SellSync includes comprehensive employee management with time tracking, sales performance metrics, and detailed reporting. Monitor productivity, manage schedules, and track commission-based earnings.',
    },
    {
      id: 'item-17',
      question: 'What reporting features are available?',
      answer: 'SellSync offers over 50 built-in reports including sales analysis, inventory tracking, customer insights, employee performance, and financial summaries. All reports can be customized, scheduled, and exported.',
    },
    {
      id: 'item-18',
      question: 'How do I migrate from my current POS system?',
      answer: 'Our migration team handles everything! We securely import your customer data, inventory, historical sales, and employee information. Most migrations are completed within 24-48 hours with minimal disruption to your business.',
    },
  ];


  const [category, setCategory] = useState<(typeof FAQ_CATEGORIES)[number]>("All")
  const visible = category === "All" ? faqItems : faqItems.filter((item) => CATEGORY_OF[item.id] === category)

  return (
    <section className="brand-section bg-brand-soft">
      <div className="brand-container flex flex-col items-center">
        <div className="max-w-2xl text-center">
          <span className="brand-eyebrow">FAQs</span>
          <h2 className="brand-h2 mt-3">Everything you need to know</h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-lg text-brand-muted">
            Setup, pricing, hardware and support questions about SellSync POS.
          </p>
        </div>

        <div role="group" aria-label="Filter questions by topic" className="no-scrollbar -mx-4 mt-8 flex w-[calc(100%+2rem)] gap-2 overflow-x-auto px-4 sm:mx-0 sm:w-auto sm:flex-wrap sm:justify-center sm:px-0">
          {FAQ_CATEGORIES.map((c) => {
            const count = c === "All" ? faqItems.length : faqItems.filter((item) => CATEGORY_OF[item.id] === c).length
            const active = c === category
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c)}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue",
                  active
                    ? "border-brand-navy bg-brand-navy text-white"
                    : "border-brand-line bg-white text-brand-ink hover:border-brand-blue hover:text-brand-blue",
                )}
              >
                {c === "All" ? "All questions" : c}
                <span className={cn("rounded-full px-1.5 text-[12px]", active ? "bg-white/15 text-white" : "bg-brand-soft text-brand-muted")}>{count}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-8 w-full max-w-3xl rounded-2xl border border-brand-line bg-white px-5 py-2 shadow-[0_18px_44px_-30px_rgba(7,28,53,0.45)] sm:px-7">
          <Accordion type="single" collapsible>
            {visible.map((item) => (
              <AccordionItem key={item.id} value={item.id} className="border-b border-brand-line last:border-0">
                <AccordionTrigger className="cursor-pointer gap-4 text-left text-base font-semibold text-brand-navy hover:no-underline">
                  <span className="flex items-start gap-3">
                    <CircleHelp className="mt-0.5 h-5 w-5 shrink-0 text-brand-sky" aria-hidden />
                    {item.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pl-8">
                  <BlurredStagger text={item.answer} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-12 w-full max-w-5xl">
          <p className="text-center text-[15px] font-semibold text-brand-navy">Still have questions? We are here to help.</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {HELP_LINKS.map(({ icon: Icon, title, text, to }) => (
              <li key={title}>
                <Link
                  to={to}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-brand-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-brand-blue/40 hover:shadow-[0_18px_40px_-26px_rgba(7,88,199,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
                >
                  <span className="brand-icon-tile shrink-0">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 font-semibold text-brand-navy group-hover:text-brand-blue">
                      {title}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                    <span className="mt-1 block text-[14px] leading-relaxed text-brand-muted">{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}


export const BlurredStagger = ({
  text = "built by sellsync.com",
}: {
  text: string;
}) => {
  const headingText = text;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.015,
      },
    },
  };

  const letterAnimation = {
    hidden: {
      opacity: 0,
      filter: "blur(10px)",
    },
    show: {
      opacity: 1,
      filter: "blur(0px)",
    },
  };

  return (
    <>
      <div className="w-full">
        <motion.p
          variants={container}
          initial="hidden"
          animate="show"
          className="text-base leading-relaxed break-words whitespace-normal"
        >
          {headingText.split("").map((char, index) => (
            <motion.span
              key={index}
              variants={letterAnimation}
              transition={{ duration: 0.3 }}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.p>
      </div>
    </>
  );
};