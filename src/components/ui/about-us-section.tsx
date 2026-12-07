"use client"

import type React from "react"
import { useEffect, useRef } from "react"
import {
  Building2,
  Users,
  Calendar,
  CheckCircle2,
  TrendingUp,
  CreditCard,
  BarChart3,
  Cloud,
  Package,
  Receipt,
  ShoppingCart,
} from "lucide-react"
import { motion, useInView, useSpring, useTransform } from "framer-motion"

const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5, ease: "easeOut" },
} as const

const services = [
  {
    icon: Cloud,
    title: "Cloud Integration",
    description:
      "Real-time synchronization across all your store locations and devices, powered by secure cloud technology.",
  },
  {
    icon: Package,
    title: "Inventory Management",
    description: "Automated alerts, real-time stock updates and clear reporting so you never run out of best sellers.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description: "Make data-driven decisions with insights on sales, margins, staff and customers.",
  },
  {
    icon: CreditCard,
    title: "Payment Processing",
    description: "Accept credit cards, debit and digital wallets securely, with every major payment method supported.",
  },
  {
    icon: Receipt,
    title: "Receipt Management",
    description: "Customizable receipt templates and automated printing for a smooth checkout experience.",
  },
  {
    icon: ShoppingCart,
    title: "Multi-Store Support",
    description: "Centralized control, location-specific settings and unified reporting across your business.",
  },
]

const stats = [
  { icon: Users, value: 500, label: "Retail Partners", suffix: "+" },
  { icon: Building2, value: 1000, label: "Stores Served", suffix: "+" },
  { icon: Calendar, value: 5, label: "Years in Retail Tech", suffix: "+" },
  { icon: TrendingUp, value: 98, label: "Customer Satisfaction", suffix: "%" },
]

export default function AboutUsSection() {
  return (
    <section id="about-section" className="brand-section scroll-mt-20 bg-brand-soft font-inter text-brand-ink">
      <div className="brand-container">
        {/* Intro */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div {...reveal}>
            <span className="brand-eyebrow">What is SellSync</span>
            <h2 className="brand-h2 mt-4">One Platform for Checkout, Inventory and Growth</h2>
            <p className="brand-lead mt-4">
              SellSync is an all-in-one Point-of-Sale system that combines powerful cloud-based software with
              high-performance POS hardware. Designed for small, medium, and large USA retail stores, it streamlines
              billing, inventory, customer management, and reporting into a single, easy-to-use platform.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Works for a single store or many locations",
                "Software and hardware designed to work together",
                "Everything stays in sync, anytime, anywhere",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-brand-ink">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.1 }} className="relative">
            <div className="overflow-hidden rounded-[14px] border border-brand-line bg-white shadow-[0_24px_48px_-24px_rgba(7,28,53,0.3)]">
              <img
                src="https://images.unsplash.com/photo-1726137569966-a7354383e2ae?w=900&auto=format&fit=crop&q=70&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHBvcyUyMHN5c3RlbXxlbnwwfHwwfHx8MA%3D%3D"
                alt="SellSync POS terminal at a retail checkout counter"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 hidden items-center gap-3 rounded-xl border border-brand-line bg-white px-4 py-3 shadow-lg sm:flex">
              <span className="brand-icon-tile h-10 w-10">
                <Cloud className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-brand-ink">Always in sync</p>
                <p className="text-xs text-brand-muted">Cloud backup, every transaction</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Capabilities */}
        <div className="brand-rail mt-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title}
              {...reveal}
              transition={{ ...reveal.transition, delay: (index % 3) * 0.08 }}
              className="brand-card p-6 transition-shadow duration-200 hover:shadow-[0_12px_32px_-12px_rgba(7,28,53,0.2)]"
            >
              <span className="brand-icon-tile">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-brand-ink">{title}</h3>
              <p className="mt-2 text-base leading-[1.5] text-brand-muted">{description}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 overflow-hidden sm:mt-12 rounded-[14px] bg-brand-navy text-white lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatCounter key={stat.label} index={i} {...stat} />
          ))}
        </div>
      </div>
    </section>
  )
}

interface StatCounterProps {
  icon: React.ComponentType<{ className?: string }>
  value: number
  label: string
  suffix: string
  index: number
}

function StatCounter({ icon: Icon, value, label, suffix, index }: StatCounterProps) {
  const countRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(countRef, { once: true })
  const springValue = useSpring(0, { stiffness: 60, damping: 18 })
  const displayValue = useTransform(springValue, (latest) => Math.floor(latest).toLocaleString())

  useEffect(() => {
    if (isInView) springValue.set(value)
  }, [isInView, value, springValue])

  return (
    <div
      ref={countRef}
      className={[
        "flex flex-col items-center gap-2 px-3 py-6 text-center sm:px-4 sm:py-8",
        index % 2 === 1 ? "border-l border-white/10" : "",
        index >= 2 ? "border-t border-white/10 lg:border-t-0" : "",
        index === 2 ? "lg:border-l" : "",
      ].join(" ")}
    >
      <Icon className="h-6 w-6 text-brand-sky" />
      <p className="text-2xl font-bold sm:text-3xl md:text-4xl">
        <motion.span>{displayValue}</motion.span>
        <span className="text-brand-orange">{suffix}</span>
      </p>
      <p className="text-xs font-medium text-white/80 sm:text-sm">{label}</p>
    </div>
  )
}
