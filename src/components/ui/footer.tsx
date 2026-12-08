import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Instagram, Twitter, Linkedin, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export function Footer() {
  return (
    <footer className="w-full bg-brand-navy font-inter">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="brand-container grid gap-10 py-16 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div className="space-y-3">
          <Link to="/" className="flex items-center space-x-2 sm:space-x-3">
            <span className="font-extrabold text-xl tracking-wide text-white">SELL<span className="text-brand-orange">SYNC</span></span>
          </Link>
          <p className="text-xs sm:text-sm text-[#B8C7DA]">
            The smarter POS system for modern USA retail stores. Streamline operations and grow your business.
          </p>
          <div className="flex space-x-3">
            {[
              { icon: <Instagram className="h-4 sm:h-5 w-4 sm:w-5" />, label: "Instagram" },
              { icon: <Twitter className="h-4 sm:h-5 w-4 sm:w-5" />, label: "Twitter" },
              { icon: <Linkedin className="h-4 sm:h-5 w-4 sm:w-5" />, label: "LinkedIn" },
              { icon: <Github className="h-4 sm:h-5 w-4 sm:w-5" />, label: "GitHub" },
            ].map((social, index) => (
              <motion.div key={index} whileHover={{ y: -5, scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <a href="#" className="text-[#B8C7DA] hover:text-white transition-colors">
                  {social.icon}
                  <span className="sr-only">{social.label}</span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6 sm:gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-white">Navigate</h3>
            <nav className="mt-3 sm:mt-4 flex flex-col space-y-2 text-xs sm:text-sm">
              <Link to="/products" className="text-[#B8C7DA] hover:text-white transition-colors">
                Products
              </Link>
              <Link to="/features" className="text-[#B8C7DA] hover:text-white transition-colors">
                Features
              </Link>
              <Link to="/hardware" className="text-[#B8C7DA] hover:text-white transition-colors">
                Hardware
              </Link>
              <Link to="/pricing" className="text-[#B8C7DA] hover:text-white transition-colors">
                Pricing
              </Link>
              <Link to="/industries" className="text-[#B8C7DA] hover:text-white transition-colors">
                Industries
              </Link>
            </nav>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-white">Support</h3>
            <nav className="mt-3 sm:mt-4 flex flex-col space-y-2 text-xs sm:text-sm">
              <Link to="/contact" className="text-[#B8C7DA] hover:text-white transition-colors">
                Contact Us
              </Link>
              <Link to="/faq" className="text-[#B8C7DA] hover:text-white transition-colors">
                FAQ
              </Link>
            </nav>

          </div>
        </div>
        <div className="grid grid-cols-2 gap-6 sm:gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-white">Legal</h3>
            <nav className="mt-3 sm:mt-4 flex flex-col space-y-2 text-xs sm:text-sm">
              <Link to="/privacy-policy" className="text-[#B8C7DA] hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-of-service" className="text-[#B8C7DA] hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link to="/cookie-policy" className="text-[#B8C7DA] hover:text-white transition-colors">
                Cookie Policy
              </Link>
            </nav>
          </div>
        </div>
        <div className="space-y-3 sm:col-span-2 lg:col-span-1">
          <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-white">Subscribe to our newsletter</h3>
          <p className="text-xs sm:text-sm text-[#B8C7DA]">
            Stay updated with POS tips, retail trends, and SellSync news.
          </p>
          <form className="flex flex-col sm:flex-row gap-2 sm:gap-0 sm:space-x-3">
            <Input type="email" placeholder="Enter your email" aria-label="Email address" className="h-11 max-w-lg flex-1 rounded-[10px] border-white/20 bg-white/5 text-base text-white placeholder:text-[#8FA3BC]" />
            <Button type="submit" className="h-11 w-full rounded-[10px] bg-brand-orange-dark px-5 text-base font-semibold text-white hover:bg-brand-orange-darker sm:w-auto">
              Subscribe
            </Button>
          </form>
        </div>
      </motion.div>
      <div className="border-t border-white/10 bg-brand-navy">
        <div className="brand-container flex flex-col items-center justify-between gap-2 pb-24 pt-6 md:flex-row md:pb-6">
          <p className="text-xs text-[#B8C7DA] text-center md:text-left">
            &copy; {new Date().getFullYear()} SellSync. All rights reserved.
          </p>
          <div className="flex flex-col items-center md:items-end gap-1">
            <p className="text-xs text-[#B8C7DA] text-center md:text-right">102 South Old Belair Road, Grovetown, GA 30813</p>
            <p className="text-[10px] text-[#8FA3BC] text-center md:text-right">Powered by cloud technology in the USA</p>
          </div>
        </div>
      </div>
    </footer >
  )
}
