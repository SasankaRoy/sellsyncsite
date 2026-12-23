import React, { useEffect, useState } from 'react';
import { SiteLayout } from "@/components/site/site-layout";
import { PageHero } from "@/components/site/page-hero";
import { cn } from "@/lib/utils";

interface Section {
  id: string;
  title: string;
}

interface PolicyLayoutProps {
  title: string;
  sections: Section[];
  children: React.ReactNode;
}

const PolicyLayout: React.FC<PolicyLayoutProps> = ({ title, sections, children }) => {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100; // Offset for header

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Header height offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <SiteLayout title={title}>
      <PageHero
        breadcrumb={title}
        eyebrow="Legal"
        title={title}
        description="Please read this page carefully. It explains how SellSync works with you and your information."
        showActions={false}
      />

      <div className="relative bg-brand-soft py-12 sm:py-20">
        <div className="brand-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">

            {/* Sidebar Navigation (Desktop) */}
            <div className="hidden lg:block lg:col-span-3 relative">
              <div className="sticky top-28 rounded-2xl border border-brand-line bg-white p-6 shadow-[0_18px_44px_-30px_rgba(7,28,53,0.45)]">
                <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.08em] text-brand-navy">
                  On this page
                </h3>
                <nav className="flex flex-col space-y-1">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      aria-current={activeSection === section.id ? "true" : undefined}
                      className={cn(
                        "block w-full rounded-lg px-3 py-2 text-left text-sm transition-all duration-200",
                        activeSection === section.id
                          ? "bg-brand-blue/10 font-bold text-brand-blue"
                          : "font-medium text-brand-muted hover:bg-brand-soft hover:text-brand-navy",
                      )}
                    >
                      {section.title}
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="rounded-2xl border border-brand-line bg-white p-6 shadow-[0_18px_44px_-30px_rgba(7,28,53,0.45)] sm:p-12 lg:col-span-9">
              <div className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:text-brand-navy prose-a:text-brand-blue prose-img:rounded-xl [&>*:first-child>h2]:mt-0 [&>*:first-child]:mt-0">
                {children}
              </div>
            </div>

          </div>
        </div>
      </div>
    </SiteLayout>
  );
};

export default PolicyLayout;
