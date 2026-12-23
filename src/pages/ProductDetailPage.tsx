import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  Mail, Phone, Send, ArrowRight, CheckCircle2, ShieldCheck, Truck, RefreshCcw,
  Package, Zap, ChevronRight,
  Smartphone, Cpu, Wifi, Shield, Battery,
  Cable, BookOpen, Monitor, Plug,
  Anchor, Archive, CheckSquare, Database, Droplets, Fingerprint, Flag, Focus, Frame,
  Gift, Inbox, Layers, ListChecks, Router, Scan, Scroll, Settings, Signal, Sparkles, Star, Sun, Tag, Touchpad, Umbrella, Headset
} from 'lucide-react';
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { motion } from 'framer-motion';
import FeaturedProductSection from "@/components/ui/featured-product-section";
import { SiteLayout } from "@/components/site/site-layout";
import { SALES_PHONE, SUPPORT_EMAIL, gradientCtaButton } from "@/components/site/brand";
import { isPendingApproval } from "@/components/site/hardware-approval";
import { PRODUCT_SLUGS, productIdFromSlug, productPath } from "@/components/site/product-slugs";
import { HARDWARE_PRODUCTS } from "@/components/site/hardware-products";

interface Product {
  id: number;
  images: string[];
  title: string;
  description: string;
  price: string;
  keyFeatures: string[];
  inTheBox: string[];
  specs?: Record<string, string>;
}

// Product details live in hardware-products.ts so every page shows the same specs.
const ALL_PRODUCTS: Product[] = HARDWARE_PRODUCTS;

const ProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // URLs use readable slugs (/product/zebra-zd411-barcode-printer); old numeric links redirect below.
  const legacyId = id && /^\d+$/.test(id) && PRODUCT_SLUGS[Number(id)] ? Number(id) : undefined;
  const foundProduct = ALL_PRODUCTS.find(p => p.id === productIdFromSlug(id));
  // Hardware awaiting owner approval shows the "not found" page (see hardware-approval.ts).
  const currentProduct = foundProduct && !isPendingApproval(foundProduct.id) ? foundProduct : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (legacyId !== undefined) {
    return <Navigate to={productPath(legacyId)} replace />;
  }

  if (!currentProduct) {
    return (
      <SiteLayout title="Product Not Found">
        <section className="flex min-h-[60vh] items-center justify-center bg-brand-soft px-4 pb-16 pt-36">
          <div className="text-center">
            <h1 className="mb-3 text-3xl font-extrabold text-brand-navy">Product Not Found</h1>
            <p className="mb-6 text-brand-muted">This product may have been removed or the link is incorrect.</p>
            <Button asChild className={`h-12 px-6 text-base ${gradientCtaButton}`}><Link to="/hardware">Browse Hardware</Link></Button>
          </div>
        </section>
      </SiteLayout>
    );
  }

  // Helper for consistent unique icons
  const getUniqueIcon = (text: string, usedSet: Set<unknown>) => {
    const t = text.toLowerCase();

    // Priority mappings
    const mappings = [
      { keys: ['android', 'os'], icon: Smartphone, color: 'text-brand-sky' },
      { keys: ['wifi', '5g', 'connect', 'network'], icon: Wifi, color: 'text-brand-blue' },
      { keys: ['scan', 'barcode', 'engine'], icon: Scan, color: 'text-brand-blue' },
      { keys: ['battery', 'power', 'mah'], icon: Battery, color: 'text-brand-sky' },
      { keys: ['rugged', 'ip65', 'ip68', 'drop', 'sealing', 'durable', 'construction'], icon: Shield, color: 'text-brand-orange' },
      { keys: ['display', 'screen', 'touch', 'monitor', 'panel', 'resolution'], icon: Monitor, color: 'text-brand-blue' },
      { keys: ['processor', 'cpu', 'memory', 'ram'], icon: Cpu, color: 'text-red-500' },
      { keys: ['print', 'thermal', 'speed', 'fast'], icon: Zap, color: 'text-brand-orange' },
      { keys: ['cut', 'cutter'], icon: Layers, color: 'text-brand-orange' },
      { keys: ['mount', 'bracket', 'vesa'], icon: Frame, color: 'text-slate-500' },
      { keys: ['interface', 'usb', 'port', 'serial', 'ethernet', 'cable'], icon: Cable, color: 'text-brand-sky' },
      { keys: ['certified', 'energy', 'star'], icon: CheckCircle2, color: 'text-emerald-500' },
      { keys: ['glare', 'glass'], icon: Sun, color: 'text-brand-orange' },
      { keys: ['spill', 'water', 'resistant'], icon: Droplets, color: 'text-brand-blue' },
      { keys: ['terminal', 'unit', 'device', 'computer'], icon: Smartphone, color: 'text-slate-700' },
      { keys: ['guide', 'manual'], icon: BookOpen, color: 'text-brand-blue' },
      { keys: ['adapter', 'supply', 'charger', 'cord'], icon: Plug, color: 'text-brand-orange' },
      { keys: ['roll', 'paper', 'ribbon'], icon: Scroll, color: 'text-stone-400' },
      { keys: ['strap', 'cloth'], icon: Sparkles, color: 'text-brand-sky' },
      { keys: ['hub'], icon: Router, color: 'text-brand-blue' }
    ];

    const selected = mappings.find(m => m.keys.some(k => t.includes(k)) && !usedSet.has(m.icon));

    if (selected) {
      usedSet.add(selected.icon);
      return { Icon: selected.icon, color: selected.color };
    }

    // Fallbacks
    const fallbacks = [
      { icon: Star, color: 'text-brand-orange' },
      { icon: Focus, color: 'text-brand-blue' },
      { icon: Fingerprint, color: 'text-brand-blue' },
      { icon: Signal, color: 'text-brand-blue' },
      { icon: Database, color: 'text-emerald-600' },
      { icon: Gift, color: 'text-brand-blue' },
      { icon: Tag, color: 'text-slate-400' },
      { icon: Archive, color: 'text-brand-orange' },
      { icon: CheckSquare, color: 'text-brand-sky' },
      { icon: Anchor, color: 'text-navy-500' },
      { icon: Settings, color: 'text-gray-600' },
      { icon: Umbrella, color: 'text-brand-blue' },
      { icon: Touchpad, color: 'text-brand-blue' },
      { icon: ListChecks, color: 'text-brand-sky' },
      { icon: Inbox, color: 'text-brand-blue' },
      { icon: Flag, color: 'text-red-400' }
    ];

    for (const fb of fallbacks) {
      if (!usedSet.has(fb.icon)) {
        usedSet.add(fb.icon);
        return { Icon: fb.icon, color: fb.color };
      }
    }

    // Final fallback
    return { Icon: Zap, color: 'text-gray-400' };
  };

  return (
    <SiteLayout
      title={currentProduct.title}
      description={currentProduct.description}
      image={currentProduct.images && currentProduct.images.length > 0 ? currentProduct.images[0] : undefined}
    >
      {/* --- MAIN CONTENT --- */}
      <section className="bg-brand-soft pb-20 pt-28 sm:pt-32">
        <div className="brand-container">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-sm text-brand-muted">
            <Link to="/" className="hover:text-brand-blue">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/hardware" className="hover:text-brand-blue">Hardware</Link>
            <ChevronRight className="h-4 w-4" />
            <span aria-current="page" className="font-medium text-brand-navy">{currentProduct.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* LEFT: IMAGE GALLERY */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl p-12 border border-slate-200 shadow-sm flex flex-col items-center justify-center min-h-[500px]"
              >
                <img
                  src={currentProduct.images[currentImageIndex]}
                  alt={currentProduct.title}
                  className="max-h-[450px] w-auto object-contain hover:scale-105 transition-transform duration-500"
                />

                {/* Image Thumbnails */}
                <div className="flex gap-2 mt-8 justify-center">
                  {currentProduct.images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-12 h-12 object-cover rounded cursor-pointer border-2 transition-all ${currentImageIndex === index
                        ? 'border-brand-orange scale-110'
                        : 'border-gray-300 hover:border-gray-400'
                        }`}
                      alt={`View image ${index + 1}`}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Technical Specifications Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                  <h3 className="text-lg font-bold text-brand-navy mb-6 flex items-center gap-2">
                    <Zap className="text-brand-orange w-5 h-5" /> Key Features
                  </h3>
                  <ul className="space-y-4">
                    {(() => {
                      const usedIcons = new Set();
                      return currentProduct.keyFeatures.map((f, i) => {
                        const { Icon, color } = getUniqueIcon(f, usedIcons);
                        return (
                          <li key={i} className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                            <Icon className={`w-4 h-4 ${color} mt-0.5 shrink-0`} />
                            {f}
                          </li>
                        );
                      });
                    })()}
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                  <h3 className="text-lg font-bold text-brand-navy mb-6 flex items-center gap-2">
                    <Package className="text-brand-orange w-5 h-5" /> What's Included
                  </h3>
                  <ul className="space-y-4">
                    {(() => {
                      const usedIcons = new Set();
                      return currentProduct.inTheBox.map((item, i) => {
                        const { Icon, color } = getUniqueIcon(item, usedIcons);
                        return (
                          <li key={i} className="flex items-center gap-3 text-slate-600 text-sm">
                            <Icon className={`w-4 h-4 ${color} shrink-0`} />
                            {item}
                          </li>
                        );
                      });
                    })()}
                  </ul>
                </div>
              </div>

              {currentProduct.specs && Object.keys(currentProduct.specs).length > 0 && (
                <div className="mt-6 bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                  <h3 className="text-lg font-bold text-brand-navy mb-6 flex items-center gap-2">
                    <Cpu className="text-brand-orange w-5 h-5" /> Specifications
                  </h3>
                  <dl className="divide-y divide-slate-100">
                    {Object.entries(currentProduct.specs as Record<string, string>).map(([label, value]) => (
                      <div key={label} className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[180px_1fr] sm:gap-4">
                        <dt className="text-sm font-semibold text-brand-navy">{label}</dt>
                        <dd className="text-sm text-slate-600">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>

            {/* RIGHT: PURCHASE INFO (Sticky) */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 space-y-8">
                <div>
                  <span className="inline-block px-3 py-1 bg-brand-orange/10 text-brand-orange-dark text-xs font-bold rounded-full mb-4 uppercase tracking-widest">
                    In Stock & Ready to Ship
                  </span>
                  <h1 className="mb-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-brand-navy md:text-5xl">
                    {currentProduct.title}
                  </h1>
                  <p className="text-lg text-slate-600 leading-relaxed mb-8">
                    {currentProduct.description}
                  </p>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-4xl font-black text-brand-navy">{currentProduct.price}</span>
                    {/^\$?[\d.,]+$/.test(String(currentProduct.price)) && <span className="text-slate-400 text-sm font-medium">USD (MSRP)</span>}
                  </div>

                  <div className="space-y-4 mb-8">
                    <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">Quantity</label>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                        <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 hover:bg-slate-100 transition-colors">-</button>
                        <input
                          type="number"
                          value={quantity}
                          onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                          className="w-12 text-center bg-transparent font-bold focus:outline-none"
                        />
                        <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 hover:bg-slate-100 transition-colors">+</button>
                      </div>
                      <span className="text-xs text-slate-500 font-medium">Bulk discounts available for 10+ units</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    <Button
                      onClick={() => setIsModalOpen(true)}
                      size="lg"
                      className={`h-14 w-full text-lg ${gradientCtaButton}`}
                    >
                      Request Enterprise Quote <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                    <ShieldCheck className="text-brand-blue w-8 h-8 mb-2 stroke-[1.5]" />
                    <span className="text-base font-extrabold text-brand-navy leading-tight">3-Year Warranty</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Enterprise Grade</span>
                  </div>
                  <div className="flex flex-col gap-1 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                    <Truck className="text-brand-blue w-8 h-8 mb-2 stroke-[1.5]" />
                    <span className="text-base font-extrabold text-brand-navy leading-tight">Nationwide Shipping</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Priority Shipping</span>
                  </div>
                  <div className="flex flex-col gap-1 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                    <RefreshCcw className="text-brand-blue w-8 h-8 mb-2 stroke-[1.5]" />
                    <span className="text-base font-extrabold text-brand-navy leading-tight">Lifecycle Management</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Device Refresh</span>
                  </div>
                  <div className="flex flex-col gap-1 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                    <Headset className="text-brand-blue w-8 h-8 mb-2 stroke-[1.5]" />
                    <span className="text-base font-extrabold text-brand-navy leading-tight">24/7 Support</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Dedicated Team</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- OTHER PRODUCTS SECTION --- */}
      <section id="other-products" className="w-full bg-white">
        <FeaturedProductSection variant="brand" />
      </section>

      {/* --- QUOTE MODAL --- */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden bg-white border-none rounded-3xl shadow-2xl">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-2/5 bg-brand-navy p-10 text-white flex flex-col justify-between">
              <div>
                <h2 className="text-3xl font-black mb-4 leading-tight">Request a Custom Quote</h2>
                <p className="text-white/70 text-sm leading-relaxed mb-8">
                  Get specialized pricing for your multi-location business or enterprise deployment.
                </p>
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4">
                  <img src={currentProduct.images[0]} className="w-12 h-12 object-contain bg-white rounded-lg p-1" alt="" />
                  <div>
                    <p className="text-[10px] font-bold text-brand-orange uppercase tracking-tighter">Requesting</p>
                    <p className="text-xs font-bold line-clamp-1">{currentProduct.title}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4 text-sm font-medium">
                <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-brand-orange" /> <a href={SALES_PHONE.href} className="hover:underline">{SALES_PHONE.display}</a></div>
                <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-brand-orange" /> <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:underline">{SUPPORT_EMAIL}</a></div>
              </div>
            </div>
            <div className="md:w-3/5 p-10">
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400">Full Name</label>
                    <Input className="h-12 bg-slate-50 border-slate-100 focus:ring-2 ring-brand-orange/20" placeholder="John Carter" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400">Work Email</label>
                    <Input className="h-12 bg-slate-50 border-slate-100 focus:ring-2 ring-brand-orange/20" type="email" placeholder="john@company.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-400">Company Name</label>
                  <Input className="h-12 bg-slate-50 border-slate-100" placeholder="Retail Group LLC" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-400">Deployment Details</label>
                  <Textarea className="min-h-[120px] bg-slate-50 border-slate-100 resize-none" placeholder="Tell us about your requirements..." />
                </div>
                <Button className={`h-14 w-full text-lg ${gradientCtaButton}`}>
                  Submit Request <Send className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </SiteLayout>
  );
};

export default ProductDetailPage;