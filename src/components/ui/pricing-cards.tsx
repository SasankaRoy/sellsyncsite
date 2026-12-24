import { Check, Loader2, CircleCheckBig, CirclePlus, Plus, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { SignupModal } from "@/components/ui/signup-modal";
import { fetchPlanList, fetchAddonList } from "@/lib/services/planList";
import type { PlanItem, AddonListItem } from "@/lib/services/planList";
import {
  fetchHardwareKitList,
  getHardwareKitDisplayName,
} from "@/lib/services/hardwareKit";
import { gradientCtaButton } from "@/components/site/brand";
import { cn } from "@/lib/utils";

function isHardwareAddon(addon: AddonListItem): boolean {
  return /hardware/i.test(addon.name);
}

function getEnrichedAddonIds(plan: PlanItem): Set<string> {
  const added = new Set<string>();
  if (plan.add_ons && plan.add_ons.length > 0) {
    for (const pa of plan.add_ons) {
      if (pa.add_on_id && pa.add_on_id._id) {
        added.add(pa.add_on_id._id);
      }
    }
  }
  return added;
}

function getPlanTagline(plan: PlanItem, isEnterprise: boolean, isFeatured: boolean): string {
  if (isEnterprise) return "For large multi-store businesses";
  if (isFeatured) return "Our most popular plan";
  if (plan.number_of_locations > 1) return `For up to ${plan.number_of_locations} stores`;
  return "Great for single stores";
}

/**
 * Spelling fixes for feature names typed into the plan admin. Fix them there too;
 * this keeps the website correct in the meantime. A null value hides the feature.
 */
const FEATURE_FIXES: [RegExp, string | null][] = [
  [/^employees?\s+man[a-z]*ment$/i, "Employee Management"],
  // The plan is called "Pro", and Enterprise already lists "Everything in Pro".
  [/^all professional features$/i, null],
];

function fixFeatureName(feature: string): string | null {
  const name = feature.trim().replace(/\s+/g, " ");
  for (const [pattern, fixed] of FEATURE_FIXES) if (pattern.test(name)) return fixed;
  return name;
}

/** Plan features come from the plan API; fix known typos and hide exact repeats (e.g. a feature entered twice). */
function uniqueFeatures(features: string[] = []): string[] {
  const seen = new Set<string>();
  return features.flatMap((f) => {
    const name = fixFeatureName(f);
    const key = name?.toLowerCase();
    if (!name || !key || seen.has(key)) return [];
    seen.add(key);
    return [name];
  });
}

function buildPricingCards(plans: PlanItem[]) {
  return plans.map((plan, index) => {
    const name = plan.plan_name.toLowerCase();
    const isEnterprise = name === "enterprise";
    const isPro = name === "pro" || name === "professional";
    const isFeatured = isPro || index === 1;

    return {
      title: plan.plan_name,
      description: getPlanTagline(plan, isEnterprise, isFeatured),
      monthlyPrice: plan.monthly_price,
      yearlyPrice: plan.yearly_price,
      isEnterprise,
      isFeatured,
      features: uniqueFeatures(plan.features),
      planAddonIds: getEnrichedAddonIds(plan),
    };
  });
}

type PricingCard = ReturnType<typeof buildPricingCards>[number];

interface SelectedPlanInfo {
  title: string;
  planId: string;
  cardIndex: number;
}

function Pricing({ showHeader = true }: { showHeader?: boolean } = {}) {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);
  // Only monthly plans for now; the Monthly/Yearly toggle below is commented out.
  const [isYearly, setIsYearly] = useState(false);
  const [signupModalOpen, setSignupModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlanInfo | undefined>(undefined);
  const [toggledAddons, setToggledAddons] = useState<Record<number, Set<string>>>({});
  const [selectedHardwareKit, setSelectedHardwareKit] = useState<Record<number, string>>({});
  const [openAddons, setOpenAddons] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { data: planListData, isLoading, isError } = useQuery({
    queryKey: ["public-plan-list", 1, 10],
    queryFn: () => fetchPlanList({ page: 1, limit: 10 }),
  });

  const { data: addonListData } = useQuery({
    queryKey: ["public-addon-list", 1, 50],
    queryFn: () => fetchAddonList({ page: 1, limit: 50 }),
  });

  const allAddons = addonListData?.results ?? [];
  const hardwareAddonIds = new Set(
    allAddons.filter(isHardwareAddon).map((addon) => addon._id),
  );

  const pricingCards: PricingCard[] = planListData?.results
    ? buildPricingCards(planListData.results)
    : [];

  const isAddonIncluded = (card: PricingCard, addonId: string): boolean => {
    return card.planAddonIds.has(addonId);
  };

  const isAddonToggled = (cardIndex: number, addonId: string): boolean => {
    return toggledAddons[cardIndex]?.has(addonId) ?? false;
  };

  const isHardwareActiveForCard = (cardIndex: number): boolean => {
    const card = pricingCards[cardIndex];
    if (!card) return false;
    return Array.from(hardwareAddonIds).some(
      (id) => isAddonIncluded(card, id) || isAddonToggled(cardIndex, id),
    );
  };

  const anyHardwareAddonActive = pricingCards.some((_, cardIndex) =>
    isHardwareActiveForCard(cardIndex),
  );

  const { data: hardwareKitListData, isLoading: isHardwareKitListLoading } = useQuery({
    queryKey: ["public-hardware-kit-list", 1, 20],
    queryFn: () => fetchHardwareKitList({ page: 1, limit: 20 }),
    enabled: anyHardwareAddonActive,
  });

  const hardwareKits = hardwareKitListData?.results ?? [];

  const handleToggleAddon = (cardIndex: number, addonId: string) => {
    setToggledAddons((prev) => {
      const current = prev[cardIndex] ? new Set(prev[cardIndex]) : new Set<string>();
      if (current.has(addonId)) {
        current.delete(addonId);
      } else {
        current.add(addonId);
      }
      return { ...prev, [cardIndex]: current };
    });

    if (hardwareAddonIds.has(addonId)) {
      const wasToggled = toggledAddons[cardIndex]?.has(addonId) ?? false;
      if (wasToggled) {
        setSelectedHardwareKit((prev) => {
          const next = { ...prev };
          delete next[cardIndex];
          return next;
        });
      }
    }
  };

  const handleSelectHardwareKit = (cardIndex: number, kitId: string) => {
    setSelectedHardwareKit((prev) => ({ ...prev, [cardIndex]: kitId }));
  };

  const handleGetStarted = (card: PricingCard, cardIndex: number) => {
    if (card.isEnterprise) {
      navigate("/demo");
      return;
    }
    const planItem = planListData?.results[cardIndex];
    if (planItem) {
      setSelectedPlan({
        title: card.title,
        planId: planItem._id,
        cardIndex,
      });
      setSignupModalOpen(true);
    }
  };

  return (
    <div className="brand-section relative w-full overflow-hidden font-inter text-brand-ink">
      {/* soft brand glow behind the cards */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[420px] bg-[radial-gradient(60%_70%_at_50%_0%,rgba(21,159,210,0.14),transparent_70%)]"
      />
      <div className="brand-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{
            type: "tween",
            ease: [0.25, 0.1, 0.25, 1.0],
            duration: 0.8,
          }}
          className="flex flex-col items-center justify-center gap-5 text-center"
        >
          {showHeader && (
            <div className="flex flex-col gap-3">
              <h2 className="text-[2rem] font-extrabold leading-tight tracking-tight text-brand-navy sm:text-[2.6rem]">
                Simple &amp; Flexible Pricing
              </h2>
              <p className="mx-auto max-w-xl text-base font-medium text-brand-ink/80 sm:text-lg">
                Choose the plan that fits your business. No hidden fees.
              </p>
            </div>
          )}

          {/* Billing toggle: hidden for now, only monthly plans are offered.
              To bring yearly plans back, remove this comment wrapper.
          <div
            role="group"
            aria-label="Billing period"
            className="flex items-center gap-1 rounded-full border border-brand-line bg-white p-1 shadow-sm"
          >
            {[
              { label: "Monthly", yearly: false },
              { label: "Yearly", yearly: true },
            ].map((option) => {
              const active = isYearly === option.yearly;
              return (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setIsYearly(option.yearly)}
                  className={cn(
                    "rounded-full px-5 py-2 text-sm font-semibold transition-all",
                    active
                      ? "bg-brand-blue text-white shadow-sm"
                      : "text-brand-muted hover:text-brand-navy",
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          */}

          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: 0.2,
                },
              },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-50px" }}
            className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-stretch gap-8 pt-10 text-left lg:grid-cols-3 lg:gap-6"
          >
            {isLoading ? (
              <div className="col-span-full flex items-center justify-center py-20 text-brand-muted">
                <Loader2 className="mr-3 h-8 w-8 animate-spin" />
                Loading plans...
              </div>
            ) : isError ? (
              <div className="col-span-full py-20 text-center text-destructive">
                Failed to load pricing plans. Please try again later.
              </div>
            ) : pricingCards.length === 0 ? (
              <div className="col-span-full py-20 text-center text-brand-muted">
                No pricing plans available at this time.
              </div>
            ) : (
              pricingCards.map((card, cardIndex) => {
                const displayPrice = isYearly ? card.yearlyPrice : card.monthlyPrice;
                const displayPeriod = isYearly ? "/year" : "/month";
                const featured = card.isFeatured;
                const activeAddonCount = allAddons.filter(
                  (addon) =>
                    isAddonIncluded(card, addon._id) || isAddonToggled(cardIndex, addon._id),
                ).length;
                const addonsOpen = openAddons[cardIndex] ?? false;
                const addonsPanelId = `plan-${cardIndex}-addons`;

                return (
                  <motion.div
                    key={cardIndex}
                    className="flex"
                    custom={{ index: cardIndex, isMobile }}
                    variants={{
                      hidden: ({ index, isMobile }: { index: number; isMobile: boolean }) => {
                        if (isMobile) return { opacity: 0, y: 20 };

                        switch (index) {
                          case 0:
                            return { opacity: 0, x: -100, y: 0 };
                          case 1:
                            return { opacity: 0, y: -50, x: 0 };
                          case 2:
                            return { opacity: 0, x: 100, y: 0 };
                          default:
                            return { opacity: 0, y: 20 };
                        }
                      },
                      visible: {
                        opacity: 1,
                        x: 0,
                        y: 0,
                        transition: {
                          type: "tween",
                          ease: [0.25, 0.1, 0.25, 1.0],
                          duration: 1.0,
                          opacity: {
                            duration: 0.8,
                            ease: "easeOut",
                          },
                        },
                      },
                    }}
                  >
                    <article
                      aria-label={`${card.title} plan`}
                      className={cn(
                        "relative flex w-full flex-col rounded-[18px] bg-white",
                        featured
                          ? "border-2 border-brand-orange shadow-[0_30px_60px_-28px_rgba(255,133,27,0.7)] lg:-my-4"
                          : "border border-brand-line shadow-[0_18px_44px_-30px_rgba(7,28,53,0.45)]",
                      )}
                    >
                      {featured && (
                        <span className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-orange-dark px-4 py-1 text-xs font-bold text-white shadow-md">
                          Most Popular
                        </span>
                      )}

                      {/* Plan header */}
                      <div
                        className={cn(
                          "flex flex-col items-center px-6 pb-7 pt-8 text-center",
                          featured
                            ? "rounded-t-[16px] bg-[linear-gradient(180deg,#FF851B_0%,#F2760F_60%,#E8690C_100%)] text-white"
                            : "rounded-t-[18px] bg-brand-soft text-brand-navy",
                        )}
                      >
                        <h3 className="text-[1.65rem] font-extrabold leading-tight">{card.title}</h3>
                        <p
                          className={cn(
                            "mt-1 text-sm font-medium",
                            featured ? "text-white/90" : "text-brand-ink/75",
                          )}
                        >
                          {card.description}
                        </p>
                        <p className="mt-4 flex items-baseline justify-center gap-1">
                          <span className="text-[2.75rem] font-extrabold leading-none tracking-tight">
                            ${displayPrice}
                          </span>
                          <span
                            className={cn(
                              "text-base font-semibold",
                              featured ? "text-white/90" : "text-brand-ink/70",
                            )}
                          >
                            {displayPeriod}
                          </span>
                        </p>
                      </div>

                      {/* Plan body */}
                      <div className="flex flex-1 flex-col px-6 pb-6 pt-6 sm:px-8">
                        <ul className="flex flex-col gap-3.5">
                          {card.features.map((feature, featureIndex) => (
                            <li
                              key={featureIndex}
                              className="flex items-start gap-3 text-[0.95rem] font-semibold text-brand-ink"
                            >
                              <Check
                                aria-hidden
                                strokeWidth={3.5}
                                className={cn(
                                  "mt-0.5 h-[18px] w-[18px] shrink-0",
                                  featured ? "text-brand-orange" : "text-emerald-600",
                                )}
                              />
                              {feature}
                            </li>
                          ))}
                        </ul>

                        {/* Add-ons (collapsible to keep the card compact) */}
                        {allAddons.length > 0 && (
                          <div className="mt-6 border-t border-brand-divider pt-4">
                            <button
                              type="button"
                              aria-expanded={addonsOpen}
                              aria-controls={addonsPanelId}
                              onClick={() =>
                                setOpenAddons((prev) => ({ ...prev, [cardIndex]: !addonsOpen }))
                              }
                              className="flex w-full items-center justify-between rounded-md py-1 text-sm font-semibold text-brand-blue hover:text-brand-navy"
                            >
                              <span>
                                Add-ons
                                {activeAddonCount > 0 && (
                                  <span className="ml-2 rounded-full bg-brand-blue/10 px-2 py-0.5 text-xs text-brand-blue">
                                    {activeAddonCount} selected
                                  </span>
                                )}
                              </span>
                              <ChevronDown
                                aria-hidden
                                className={cn(
                                  "h-4 w-4 transition-transform",
                                  addonsOpen && "rotate-180",
                                )}
                              />
                            </button>

                            {addonsOpen && (
                              <div id={addonsPanelId} className="mt-3 space-y-2.5">
                                {allAddons.map((addon) => {
                                  const included = isAddonIncluded(card, addon._id);
                                  const toggled = isAddonToggled(cardIndex, addon._id);
                                  const active = included || toggled;
                                  const isHardware = isHardwareAddon(addon);

                                  const addonPrice = isYearly
                                    ? `+$${addon.yearly_price}/yr`
                                    : `+$${addon.monthly_price}/mo`;

                                  return (
                                    <div key={addon._id}>
                                      <div
                                        className={cn(
                                          "flex items-center justify-between rounded-lg border px-3 py-2.5 text-sm transition-colors",
                                          active
                                            ? "border-emerald-300 bg-emerald-50/50"
                                            : "border-brand-line bg-transparent",
                                        )}
                                      >
                                        <div className="flex min-w-0 items-center gap-2.5">
                                          {included ? (
                                            <CircleCheckBig className="h-4 w-4 shrink-0 text-emerald-600" />
                                          ) : active ? (
                                            <CircleCheckBig className="h-4 w-4 shrink-0 text-brand-blue" />
                                          ) : (
                                            <CirclePlus className="h-4 w-4 shrink-0 text-brand-muted" />
                                          )}
                                          <span className="truncate">{addon.name}</span>
                                        </div>
                                        <div className="ml-2 flex shrink-0 items-center gap-2.5">
                                          <span className="whitespace-nowrap text-xs font-semibold text-emerald-700">
                                            {addonPrice}
                                          </span>
                                          {included ? (
                                            <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-emerald-700">
                                              Included
                                            </span>
                                          ) : (
                                            <button
                                              type="button"
                                              aria-label={`${toggled ? "Remove" : "Add"} ${addon.name}`}
                                              aria-pressed={toggled}
                                              onClick={() => handleToggleAddon(cardIndex, addon._id)}
                                              className={cn(
                                                "inline-flex h-5 w-5 items-center justify-center rounded-full transition-colors",
                                                toggled
                                                  ? "bg-brand-blue text-white"
                                                  : "bg-brand-soft text-brand-muted hover:bg-brand-line",
                                              )}
                                            >
                                              {toggled ? <X className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                                            </button>
                                          )}
                                        </div>
                                      </div>

                                      {isHardware && active && (
                                        <div className="ml-1 mt-2 rounded-lg border border-brand-line bg-brand-soft p-3">
                                          <p className="mb-2 text-xs font-medium text-brand-muted">
                                            Select a hardware kit
                                          </p>
                                          {isHardwareKitListLoading ? (
                                            <div className="flex items-center gap-2 py-2 text-xs text-brand-muted">
                                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                              Loading hardware kits...
                                            </div>
                                          ) : hardwareKits.length === 0 ? (
                                            <p className="py-1 text-xs text-brand-muted">
                                              No hardware kits available.
                                            </p>
                                          ) : (
                                            <div className="space-y-1.5">
                                              {hardwareKits.map((kit) => {
                                                const isSelected =
                                                  selectedHardwareKit[cardIndex] === kit.id;
                                                return (
                                                  <button
                                                    type="button"
                                                    key={kit.id}
                                                    aria-pressed={isSelected}
                                                    onClick={() =>
                                                      handleSelectHardwareKit(cardIndex, kit.id)
                                                    }
                                                    className={cn(
                                                      "flex w-full items-center justify-between rounded-md border px-2.5 py-1.5 text-left text-xs transition-colors",
                                                      isSelected
                                                        ? "border-brand-blue bg-brand-blue/5"
                                                        : "border-brand-line bg-white hover:bg-brand-soft",
                                                    )}
                                                  >
                                                    <span className="truncate">
                                                      {getHardwareKitDisplayName(kit)}
                                                    </span>
                                                    {isSelected && (
                                                      <CircleCheckBig className="ml-2 h-3.5 w-3.5 shrink-0 text-brand-blue" />
                                                    )}
                                                  </button>
                                                );
                                              })}
                                            </div>
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        )}

                        <div className="mt-auto pt-7">
                        <Button
                          type="button"
                          onClick={() => handleGetStarted(card, cardIndex)}
                          className={cn(
                            "h-12 w-full text-base",
                            featured
                              ? gradientCtaButton
                              : "rounded-[10px] border border-[#D6E2F2] bg-[#EAF1FB] font-bold text-brand-navy shadow-none hover:border-brand-blue hover:bg-brand-blue hover:text-white",
                          )}
                        >
                          Get Started
                        </Button>
                        </div>
                      </div>
                    </article>
                  </motion.div>
                );
              })
            )}
          </motion.div>
        </motion.div>
      </div>
      <SignupModal
        open={signupModalOpen}
        onOpenChange={(v: boolean) => {
          if (!v) setSelectedPlan(undefined);
          setSignupModalOpen(v);
        }}
        planInfo={selectedPlan}
        isYearly={isYearly}
        allAddons={allAddons}
        toggledAddons={selectedPlan ? toggledAddons[selectedPlan.cardIndex] : undefined}
      />
    </div>
  );
}

export { Pricing };
