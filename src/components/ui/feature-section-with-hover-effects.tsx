import { cn } from "@/lib/utils";
import {
  IconCloud,
  IconRocket,
  IconLock,
  IconBolt,
  IconTrendingUp,
  IconRefresh,
  IconPhone,
  IconShieldCheckFilled,
} from "@tabler/icons-react";

export function FeaturesSectionWithHoverEffects() {
  const features = [
    {
      title: "SaaS Model",
      description:
        "Simple monthly plans designed for your budget.",
      icon: <IconCloud />,
    },
    {
      title: "Easy Onboarding",
      description:
        "Hands-on support to get your team up to speed quickly.",
      icon: <IconRocket />,
    },
    {
      title: "Secure & Reliable",
      description: "99.9% uptime with secure cloud hosting for peace of mind.",
      icon: <IconLock />,
    },
    {
      title: "Fast Installation",
      description:
        "Get up and running quickly with minimal technical setup.",
      icon: <IconBolt />,
    },
    {
      title: "Scalable Growth",
      description: "Built to grow with you, for single or multi-store businesses.",
      icon: <IconTrendingUp />,
    },
    {
      title: "Always Improving",
      description:
        "Regular updates and new feature releases included automatically.",
      icon: <IconRefresh />,
    },
    {
      title: "24/7 Support",
      description:
        "Dedicated support whenever you need it, day or night.",
      icon: <IconPhone />,
    },
    {
      title: "Built for Retail",
      description:
        "Designed around the everyday needs of liquor, convenience, grocery and specialty stores.",
      icon: <IconShieldCheckFilled />,
    },
  ];
  return (
    <div className="relative z-10 grid grid-cols-2 gap-3 font-inter sm:gap-6 lg:grid-cols-4">
      {features.map((feature) => (
        <Feature key={feature.title} {...feature} />
      ))}
    </div>
  );
}

const Feature = ({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "group/feature flex h-full flex-col rounded-xl border border-brand-line bg-white p-4 transition-colors sm:p-6 duration-200",
        "hover:border-brand-blue/40 hover:bg-brand-soft"
      )}
    >
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-brand-blue/10 text-brand-blue sm:h-12 sm:w-12 [&_svg]:h-5 [&_svg]:w-5 sm:[&_svg]:h-6 sm:[&_svg]:w-6">
        {icon}
      </span>
      <h3 className="mt-3 text-[15px] font-semibold leading-snug text-brand-ink sm:mt-4 sm:text-lg">{title}</h3>
      <p className="mt-1.5 text-[13px] leading-[1.5] text-brand-muted sm:mt-2 sm:text-[15px]">{description}</p>
    </div>
  );
};
