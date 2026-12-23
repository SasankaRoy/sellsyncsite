import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, PhoneCall, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { SALES_PHONE, SUPPORT_EMAIL, gradientCtaButton, reveal } from "@/components/site/brand";
import { cn } from "@/lib/utils";

export const CONTACT = {
  phone: SALES_PHONE,
  email: SUPPORT_EMAIL,
  location: {
    display: "102 South Old Belair Road, Grovetown, GA 30813",
    link: "https://maps.app.goo.gl/81FkxnHtqXinR6Dj9",
  },
} as const;

type Fields = { name: string; business: string; email: string; phone: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Digits, spaces and + ( ) - . only, with 10 to 15 digits in total. */
const PHONE_RE = /^\+?[\d\s().-]+$/;
const phoneDigits = (v: string) => v.replace(/\D/g, "").length;

function validate(f: Fields): Errors {
  const errors: Errors = {};
  if (!f.name.trim()) errors.name = "Please enter your name.";
  if (!f.business.trim()) errors.business = "Please enter your business name.";
  if (!f.email.trim()) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(f.email.trim())) errors.email = "Please enter a valid email address.";
  const phone = f.phone.trim();
  if (phone && (!PHONE_RE.test(phone) || phoneDigits(phone) < 10 || phoneDigits(phone) > 15))
    errors.phone = "Please enter a valid phone number, e.g. (555) 123-4567.";
  if (!f.message.trim()) errors.message = "Please enter a message.";
  return errors;
}

const fieldClass =
  "w-full rounded-[10px] border bg-white px-4 text-[16px] text-brand-ink placeholder:text-brand-ink/70 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-blue/30";

/**
 * "Get in Touch" contact block. There is no contact API yet, so sending opens the
 * visitor's email app with the message filled in, addressed to the support inbox.
 */
export function ContactSection({ className }: { className?: string }) {
  const [fields, setFields] = useState<Fields>({ name: "", business: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});

  const update = (key: keyof Fields) => (value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as (keyof Fields)[])[0];
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    const subject = `Website inquiry from ${fields.name.trim()} (${fields.business.trim()})`;
    const details = [
      `Name: ${fields.name.trim()}`,
      `Business: ${fields.business.trim()}`,
      `Email: ${fields.email.trim()}`,
      fields.phone.trim() && `Phone: ${fields.phone.trim()}`,
    ].filter(Boolean);
    const body = `${fields.message.trim()}\n\n${details.join("\n")}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast.success("Your email app is opening with your message. Press send to reach our team.");
  };

  const describedBy = (key: keyof Fields) => (errors[key] ? `contact-${key}-error` : undefined);

  return (
    <section
      id="get-in-touch"
      aria-labelledby="get-in-touch-title"
      className={cn("brand-section scroll-mt-20 bg-brand-soft font-inter", className)}
    >
      <div className="brand-container">
        <motion.div
          {...reveal}
          className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-10 rounded-[24px] border border-brand-line bg-white p-6 shadow-[0_24px_60px_-34px_rgba(7,28,53,0.4)] sm:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 lg:p-14"
        >
          {/* Details */}
          <div>
            <h2
              id="get-in-touch-title"
              className="text-[34px] font-extrabold leading-tight tracking-tight text-brand-navy md:text-[44px]"
            >
              Get in Touch
            </h2>
            <p className="mt-3 text-lg text-brand-ink md:text-[19px]">
              Have questions? Our team is here to help.
            </p>

            <ul className="mt-8 space-y-6">
              <li>
                <a
                  href={CONTACT.phone.href}
                  className="group flex items-center gap-4 text-[19px] font-semibold text-brand-ink md:text-[21px]"
                >
                  <PhoneCall className="h-8 w-8 shrink-0 text-brand-blue" strokeWidth={1.75} />
                  <span className="group-hover:text-brand-blue">{CONTACT.phone.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="group flex items-center gap-4 text-[19px] font-semibold text-brand-ink md:text-[21px]"
                >
                  <Mail className="h-8 w-8 shrink-0 text-brand-blue" strokeWidth={1.75} />
                  <span className="break-all group-hover:text-brand-blue">{CONTACT.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-4 text-[19px] font-semibold text-brand-ink md:text-[21px]">
                <a
                  href={CONTACT.location.link}
                  className="group flex items-center gap-4 text-[19px] font-semibold text-brand-ink md:text-[21px]"
                >
                  <MapPin className="h-8 w-8 shrink-0 text-brand-blue" strokeWidth={1.75} />
                  <span className="break-all group-hover:text-brand-blue">
                    {CONTACT.location.display}
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Form */}
          <form
            noValidate
            onSubmit={onSubmit}
            aria-label="Contact form"
            className="space-y-4 rounded-2xl border border-brand-line bg-brand-soft/60 p-5 sm:p-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
            {(
              [
                { key: "name", label: "Your Name", type: "text", autoComplete: "name", required: true },
                { key: "business", label: "Business Name", type: "text", autoComplete: "organization", required: true },
                { key: "email", label: "Your Email", type: "email", autoComplete: "email", required: true },
                { key: "phone", label: "Phone Number", type: "tel", autoComplete: "tel", required: false },
              ] as const
            ).map(({ key, label, type, autoComplete, required }) => (
              <div key={key}>
                <label htmlFor={`contact-${key}`} className="sr-only">
                  {label} {required ? "(required)" : "(optional)"}
                </label>
                <input
                  id={`contact-${key}`}
                  type={type}
                  autoComplete={autoComplete}
                  inputMode={type === "tel" ? "tel" : undefined}
                  placeholder={required ? `${label} *` : `${label} (optional)`}
                  value={fields[key]}
                  onChange={(e) => update(key)(e.target.value)}
                  aria-invalid={!!errors[key]}
                  aria-describedby={describedBy(key)}
                  className={cn(
                    fieldClass,
                    "h-12",
                    errors[key] ? "border-red-500" : "border-brand-line focus:border-brand-blue",
                  )}
                />
                {errors[key] && (
                  <p
                    id={`contact-${key}-error`}
                    className="mt-1.5 text-sm font-medium text-red-600"
                  >
                    {errors[key]}
                  </p>
                )}
              </div>
            ))}
            </div>

            <div>
              <label htmlFor="contact-message" className="sr-only">
                Message (required)
              </label>
              <textarea
                id="contact-message"
                rows={5}
                placeholder="Message *"
                value={fields.message}
                onChange={(e) => update("message")(e.target.value)}
                aria-invalid={!!errors.message}
                aria-describedby={describedBy("message")}
                className={cn(
                  fieldClass,
                  "min-h-[140px] resize-y py-3",
                  errors.message ? "border-red-500" : "border-brand-line focus:border-brand-blue",
                )}
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 text-sm font-medium text-red-600">
                  {errors.message}
                </p>
              )}
            </div>

            <Button type="submit" className={cn(gradientCtaButton, "h-12 w-full text-[17px]")}>
              <Send className="h-5 w-5" />
              Send Message
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
