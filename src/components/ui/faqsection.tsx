"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

type FAQItem = {
  question: string;
  answer: string;
};

interface FAQSectionProps {
  title?: string;
  subtitle?: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
  onButtonClick?: () => void;
  faqsLeft: FAQItem[];
  faqsRight: FAQItem[];
  className?: string;
}

export function FAQSection({
  title = "Product & Account Help",
  subtitle = "Frequently Asked Questions",
  description = "Get instant answers to the most common questions about your account, product setup, and updates.",
  buttonLabel = "Browse All FAQs",
  buttonHref,
  onButtonClick,
  faqsLeft,
  faqsRight,
  className,
}: FAQSectionProps) {
  const linkClass =
    "h-12 gap-2 rounded-[10px] border border-brand-blue bg-white px-6 text-base font-semibold text-brand-blue shadow-none hover:bg-brand-blue hover:text-white";

  return (
    <section className={cn("brand-section w-full bg-brand-soft font-inter text-brand-ink", className)}>
      <div className="brand-container">
        {/* Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="brand-eyebrow">{subtitle}</span>
          <h2 className="brand-h2 mt-4">{title}</h2>
          <p className="brand-lead mx-auto mt-4 max-w-xl">{description}</p>
        </div>

        {/* FAQs */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 text-left md:grid-cols-2 md:gap-6">
          {[faqsLeft, faqsRight].map((faqColumn, columnIndex) => (
            <Accordion key={columnIndex} type="single" collapsible className="space-y-4">
              {faqColumn.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${columnIndex}-${i}`}
                  className="rounded-xl border border-brand-line bg-white px-5 data-[state=open]:border-brand-blue/40"
                >
                  <AccordionTrigger className="py-4 text-left text-base font-semibold text-brand-ink hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-[15px] leading-[1.5] text-brand-muted">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ))}
        </div>

        <div className="mt-10 text-center">
          {buttonHref ? (
            <Button asChild className={linkClass}>
              <Link to={buttonHref}>
                {buttonLabel}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          ) : (
            <Button className={linkClass} onClick={onButtonClick}>
              {buttonLabel}
              <ArrowRight className="h-5 w-5" />
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
