import React, { useState } from 'react';
import { ChevronUp, Mail, Phone, User, Send, ArrowRight, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { isPendingApproval } from "@/components/site/hardware-approval";
import { productPath } from "@/components/site/product-slugs";
import { getHardwareProduct } from "@/components/site/hardware-products";

/** Order of the product cards. */
const CARD_ORDER = [5, 8, 1, 3, 4, 9, 7];
import { SALES_PHONE, SUPPORT_EMAIL } from "@/components/site/brand";

// Interface for Product Data
interface Product {
  id: number;
  images: string[];
  title: string;
  description: string;
  isTitleBlue?: boolean;
  keyFeatures?: string[];
  inTheBox?: string[];
  price?: string;
}

interface FeaturedProductSectionProps {
  /** "brand" = redesigned landing-page look; "default" keeps the original styling used on other pages. */
  variant?: "default" | "brand";
}

const FeaturedProductSection: React.FC<FeaturedProductSectionProps> = ({ variant = "default" }) => {
  const isBrand = variant === "brand";
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({});

  const handleQuantityChange = (id: number, qty: number) => {
    setQuantities(prev => ({ ...prev, [id]: qty }));
  };

  // Product details live in hardware-products.ts so every page shows the same specs.
  const allProducts: Product[] = CARD_ORDER.map((id) => getHardwareProduct(id)).flatMap((p) =>
    p
      ? [{
          id: p.id,
          images: p.cardImages ?? p.images,
          title: p.title,
          description: p.summary,
          keyFeatures: p.keyFeatures,
          inTheBox: p.inTheBox,
          price: p.price,
        }]
      : [],
  );
  // Products awaiting owner approval stay hidden (see hardware-approval.ts).
  const products = allProducts.filter((p) => !isPendingApproval(p.id));

  const handleContactClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleViewDetails = (product: Product) => {
    navigate(productPath(product.id));
  };

  return (
    <div className={isBrand ? "w-full bg-white font-inter relative" : "w-full bg-white font-sans relative min-h-screen flex items-center"}>

      {/* Main Grid Container */}
      <div className={isBrand ? "brand-container brand-section flex flex-col items-center" : "w-full px-6 py-12 lg:px-12 flex flex-col items-center"}>

        {/* Section Header */}
        {isBrand ? (
          <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
            <span className="brand-eyebrow">Products</span>
            <h2 className="brand-h2 mt-4">A Complete POS System, Including Accessories</h2>
            <p className="brand-lead mt-4 mx-auto max-w-2xl">
              Retail-grade hardware built to work with SellSync software from day one.
            </p>
          </div>
        ) : (
        <div className="text-center mb-12 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
            Get a Comprehensive POS System <br className="hidden md:block" />
            <span className="text-brand-orange-dark"> – Including Accessories – </span> <br className="hidden md:block" />
            With Our Hardware
          </h2>
        </div>
        )}

        <div className={isBrand ? "brand-rail w-full sm:grid-cols-2 lg:grid-cols-3" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 h-full w-full"}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              quantity={quantities[product.id] || 1}
              onQuantityChange={(qty) => handleQuantityChange(product.id, qty)}
              onViewDetails={() => handleViewDetails(product)}
              onContactClick={() => handleContactClick(product)}
              isBrand={isBrand}
            />
          ))}
        </div>
      </div>

      {/* Product Inquiry Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden bg-white rounded-2xl border-2 border-brand-orange shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-5 h-full">
            {/* Sidebar (Visual) */}
            <div className="md:col-span-2 bg-gradient-to-br from-brand-orange to-brand-orange-dark p-6 text-white flex flex-col justify-between hidden md:flex">
              <div>
                <h4 className="text-xl font-bold mb-2">Get in Touch</h4>
                <p className="text-white/85 text-sm mb-6">We'd love to help you find the perfect hardware for your business.</p>
                {selectedProduct && (
                  <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/10 mb-4">
                    <img src={selectedProduct.images[0]} alt="Product" className="w-16 h-16 object-contain mb-2 bg-white rounded-lg p-1" />
                    <p className="font-semibold text-xs opacity-90 line-clamp-2">{selectedProduct.title}</p>
                    <p className="text-xs mt-1">Quantity: <span className="font-bold">{quantities[selectedProduct.id] || 1}</span></p>
                  </div>
                )}
                <div className="bg-white/5 p-3 rounded-lg border border-white/5 mb-6">
                  <p className="text-xs opacity-80">Products in our catalog: <span className="font-bold text-white">{products.length}</span></p>
                </div>
              </div>
              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3 opacity-90">
                  <Phone size={16} /> <a href={SALES_PHONE.href} className="hover:underline">{SALES_PHONE.display}</a>
                </div>
                <div className="flex items-center gap-3 opacity-90">
                  <Mail size={16} /> <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:underline">{SUPPORT_EMAIL}</a>
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div className="md:col-span-3 p-6 md:p-8">
              <DialogHeader className="mb-6">
                <DialogTitle className="text-2xl font-bold text-gray-900">Request Details</DialogTitle>
                <DialogDescription className="text-gray-500">
                  Fill out the form below to inquire about <span className="font-semibold text-brand-orange-dark">{quantities[selectedProduct?.id || 0] || 1}x {selectedProduct?.title}</span>.
                </DialogDescription>
              </DialogHeader>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <Input id="name" placeholder="John Doe" className="pl-9 bg-gray-50 border-gray-200 focus:bg-white transition-colors" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <Input id="email" type="email" placeholder="john@example.com" className="pl-9 bg-gray-50 border-gray-200 focus:bg-white transition-colors" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                  <Textarea
                    id="message"
                    placeholder="I'm interested in..."
                    className="min-h-[100px] bg-gray-50 border-gray-200 focus:bg-white transition-colors resize-none"
                  />
                </div>

                <Button type="submit" className="w-full bg-brand-orange-dark hover:bg-brand-orange-darker text-white font-bold py-6 rounded-xl shadow-lg shadow-brand-orange/20 transition-all active:scale-[0.98]">
                  Send Inquiry <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Floating Action Button (Bottom Right) */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={isBrand
          ? "fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-[10px] bg-brand-navy text-white shadow-lg transition-colors hover:bg-brand-blue"
          : "fixed bottom-8 right-8 bg-brand-orange-dark hover:bg-brand-orange-darker text-white p-3 rounded shadow-lg transition-colors z-50"}
        aria-label="Back to top"
      >
        <ChevronUp size={20} strokeWidth={3} />
      </button>



    </div>
  );
};

// Individual Card Component
const ProductCard: React.FC<{
  product: Product,
  quantity: number,
  onQuantityChange: (qty: number) => void,
  onViewDetails: () => void,
  onContactClick: () => void,
  isBrand?: boolean
}> = ({ product, quantity, onQuantityChange, onViewDetails, onContactClick, isBrand }) => {
  if (isBrand) {
    return (
      <article
        id={`product-${product.id}`}
        className="brand-card flex h-full flex-col p-5 sm:p-6 transition-shadow duration-200 hover:shadow-[0_12px_32px_-12px_rgba(7,28,53,0.25)]"
      >
        <div className="mb-6 flex h-48 w-full items-center sm:h-56 justify-center gap-1 rounded-[10px] bg-brand-soft p-4">
          {product.id === 1 ? (
            product.images.slice(0, 2).map((img: string, i: number) => (
              <img key={i} src={img} alt={`${product.title} ${i + 1}`} loading="lazy" className="max-h-full max-w-[55%] object-contain mix-blend-multiply" />
            ))
          ) : (
            <img src={product.images[0]} alt={product.title} loading="lazy" className="max-h-full max-w-full object-contain mix-blend-multiply" />
          )}
        </div>
        <h3 className="text-lg font-semibold leading-snug text-brand-ink">{product.title}</h3>
        <p className="mt-2 flex-grow text-[15px] leading-[1.5] text-brand-muted">{product.description}</p>
        <div className="mt-6 flex w-full items-center gap-3">
          <label className="sr-only" htmlFor={`qty-${product.id}`}>Quantity</label>
          <input
            id={`qty-${product.id}`}
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => onQuantityChange(parseInt(e.target.value) || 1)}
            className="h-12 w-16 rounded-[10px] border border-brand-line bg-white px-3 text-center text-base text-brand-ink focus:border-brand-blue focus:outline-none"
          />
          <button
            onClick={onViewDetails}
            className="flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border border-brand-blue bg-white px-4 text-[15px] sm:text-base font-semibold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
          >
            View Details <ArrowRight size={18} />
          </button>
        </div>
      </article>
    );
  }

  return (
    <div className="col-xs-12 col-sm-6 col-lg-4 col-xl-4 h-full w-full">
      <div className="hard-box bg-white rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] p-12 flex flex-col items-center text-center h-full min-h-[500px] border border-gray-200 hover:border-gray-300 transition-all duration-300" id={`product-${product.id}`}>

        {/* Image Area */}
        <div className="hard-img h-72 w-full flex items-center justify-center mb-8 gap-1">
          {(product.id === 1) ? (
            product.images.slice(0, 2).map((img: string, i: number) => (
              <img
                key={i}
                loading="lazy"
                decoding="async"
                src={img}
                alt={`${product.title} ${i + 1}`}
                className="max-h-full max-w-[55%] object-contain transform hover:scale-110 transition-transform duration-300"
              />
            ))
          ) : (

            <img
              loading="lazy"
              decoding="async"
              src={product.images[0]}
              alt={product.title}
              className="max-h-full max-w-full object-contain transform hover:scale-105 transition-transform duration-300"
            />
          )}
        </div>

        {/* Title */}
        <h3 className={`text-2xl font-bold mb-4 leading-tight ${product.isTitleBlue ? 'text-brand-blue' : 'text-black'}`}>
          {product.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-lg leading-relaxed mb-8 flex-grow">
          {product.description}
        </p>

        {/* Action Area (Quantity + View Details Button) */}
        <div className="w-full mt-auto flex items-center justify-center gap-6">
          {/* Quantity Input */}
          <div className="relative">
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => onQuantityChange(parseInt(e.target.value) || 1)}
              className="w-14 h-11 border border-gray-200 rounded pl-3 pr-1 text-gray-600 text-sm focus:outline-none focus:border-brand-orange"
            />
          </div>

          <button
            onClick={onViewDetails}
            className="bg-brand-orange-dark hover:bg-brand-orange-darker text-white font-bold py-3 px-6 rounded-full text-base transition-colors shadow-lg shadow-brand-orange/30 flex items-center justify-center gap-2 whitespace-nowrap"
          >
            View Details <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProductSection;
