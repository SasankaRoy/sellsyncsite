import type { ReactNode } from "react"
import { motion } from "framer-motion"
import { reveal } from "@/components/site/brand"
import { cn } from "@/lib/utils"

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  className?: string
}) {
  return (
    <motion.div {...reveal} className={cn("mx-auto mb-12 max-w-3xl text-center md:mb-16", className)}>
      <span className="brand-eyebrow">{eyebrow}</span>
      <h2 className="brand-h2 mt-4">{title}</h2>
      {description && <p className="brand-lead mx-auto mt-4 max-w-2xl">{description}</p>}
    </motion.div>
  )
}
