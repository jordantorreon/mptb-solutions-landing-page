import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  CreditCard,
  Truck,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { equipment, productPerks, site, stats, steps } from "@/lib/site";

const perkIcons = {
  badge: BadgeCheck,
  card: CreditCard,
  truck: Truck,
  shield: ShieldCheck,
};

export function SectionHeading({
  title,
  description,
  light = false,
}: {
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <h2
        className={`text-3xl font-semibold tracking-tight text-balance sm:text-4xl ${light ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed text-pretty ${light ? "text-white/75" : "text-ink/70"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function Equipment() {
  return (
    <section id="equipment" className="scroll-mt-16 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title="Equipment for your office, store or site."
          description="We also sell the hardware. Order a single device or everything for a new location, delivered to your door."
        />

        <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {equipment.map((item) => (
            <li key={item.title} className="flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{item.description}</p>
              <ul className="mt-5 mb-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-ink/80">
                {item.items.map((name) => (
                  <li key={name} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                    {name}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="mt-auto inline-flex items-center gap-1.5 self-start text-sm font-medium text-brand hover:text-brand-dark"
                aria-label={`Request a quote for ${item.title}`}
              >
                Request a quote
                <ArrowRight className="size-4" aria-hidden />
              </a>
            </li>
          ))}
        </ul>

        <ul className="mt-16 grid gap-8 border-t border-ink/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {productPerks.map((perk) => {
            const Icon = perkIcons[perk.icon];
            return (
              <li key={perk.title} className="flex items-start gap-3">
                <Icon className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.75} aria-hidden />
                <div>
                  <p className="text-sm font-semibold text-ink">{perk.title}</p>
                  <p className="mt-0.5 text-sm text-ink/70">{perk.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  const points = [
    "Our own software, developed and supported by us",
    "Genuine equipment from trusted brands",
    "Transparent pricing and quick quotations",
    "Product warranty and after-sales assistance",
  ];

  return (
    <section id="about" className="scroll-mt-16 bg-surface py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-4 -bottom-6 rounded-2xl bg-brand p-6 text-white shadow-xl sm:-right-8 sm:p-8">
            <p className="text-4xl font-semibold tracking-tight">10+</p>
            <p className="mt-1 text-sm text-white/80">Years of combined
              <br />
              industry experience
            </p>
          </div>
        </div>

        <div>
          <SectionHeading
            title="We build the software and sell the equipment."
            description={`${site.name} is a technology company in ${site.address}. We develop One Punch and One Patrol, and we sell biometric devices, CCTV and security systems, and networking equipment online.`}
          />
          <ul className="mt-10 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-ink/80">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" />
                {point}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-brand"
          >
            Talk to us
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="bg-ink py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="border-l border-brand pl-6">
            <p className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-white/70">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="scroll-mt-16 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title="Ordering made simple."
          description="The same four steps, whether you need a single device, a full set of equipment or a software subscription."
        />
        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              <span className="font-mono text-sm text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="mt-4 h-px w-full bg-black/10">
                <div className="h-px w-12 bg-brand" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Contact() {
  const details = [
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: MapPin, label: "Office", value: site.address },
  ];

  return (
    <section id="contact" className="scroll-mt-16 bg-ink py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading
            light
            title="Let's talk about what you need."
            description="Tell us which software or equipment you're interested in and our team will send you a quotation within one business day."
          />
          <ul className="mt-12 space-y-6">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-full border border-white/20 text-white">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="text-xs tracking-wider text-white/65 uppercase">{label}</p>
                  {href ? (
                    <a href={href} className="text-white transition-colors hover:underline">
                      {value}
                    </a>
                  ) : (
                    <p className="text-white">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
