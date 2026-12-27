import Image from "next/image";
import {
  ArrowRight,
  CalendarDays,
  ClipboardCheck,
  Clock,
  CloudOff,
  FileText,
  Nfc,
  TriangleAlert,
  Wallet,
} from "lucide-react";
import { software } from "@/lib/site";
import { PatrolPhone } from "./PatrolPhone";

const icons = {
  clock: Clock,
  calendar: CalendarDays,
  wallet: Wallet,
  file: FileText,
  nfc: Nfc,
  alert: TriangleAlert,
  offline: CloudOff,
  review: ClipboardCheck,
};

type Product = (typeof software)[keyof typeof software];

function ProductIntro({ product, cta }: { product: Product; cta: string }) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <Image src={product.icon} alt="" width={56} height={56} className="size-14 rounded-xl" />
        <div>
          <p className="text-lg font-semibold text-ink">{product.name}</p>
          <p className="text-sm text-ink/70">{product.kind}</p>
        </div>
      </div>
      <h2 className="mt-8 text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl">
        {product.title}
      </h2>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-pretty text-ink/70">
        {product.description}
      </p>
      <a
        href="#contact"
        className={`mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90 ${cta}`}
      >
        Ask about {product.name}
        <ArrowRight className="size-4" aria-hidden />
      </a>
    </div>
  );
}

function Features({
  product,
  accent,
  className,
}: {
  product: Product;
  accent: string;
  className: string;
}) {
  return (
    <ul className={`grid gap-x-8 gap-y-8 ${className}`}>
      {product.features.map((feature) => {
        const Icon = icons[feature.icon];
        return (
          <li key={feature.title}>
            <Icon className={`size-6 ${accent}`} strokeWidth={1.75} aria-hidden />
            <h3 className="mt-3 font-semibold text-ink">{feature.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{feature.description}</p>
          </li>
        );
      })}
    </ul>
  );
}

export function Software() {
  return (
    <>
      <section id="one-punch" className="scroll-mt-16 overflow-hidden bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-[2fr_3fr]">
            <ProductIntro product={software.onePunch} cta="bg-punch" />
            <div className="overflow-hidden rounded-2xl border border-ink/10 shadow-xl shadow-ink/10 lg:-mr-24 xl:-mr-40">
              <Image
                src="/products/hri-system.png"
                alt="One Punch HRIS dashboard showing daily attendance counts, pending approvals and an attendance chart"
                width={3356}
                height={1628}
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="h-auto w-full"
              />
            </div>
          </div>
          <Features
            product={software.onePunch}
            accent="text-punch"
            className="mt-16 sm:grid-cols-2 lg:grid-cols-4"
          />
        </div>
      </section>

      <section id="one-patrol" className="scroll-mt-16 bg-surface py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[2fr_3fr] lg:px-8">
          <PatrolPhone />
          <div className="max-lg:order-first">
            <ProductIntro product={software.onePatrol} cta="bg-patrol" />
            <Features
              product={software.onePatrol}
              accent="text-patrol"
              className="mt-12 sm:grid-cols-2"
            />
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-balance text-white sm:text-3xl">
            Better together, with the devices to match.
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-pretty text-white/80">
            Punches from your biometric devices sync to One Punch for timekeeping and payroll. One
            Patrol takes guard details from your One Punch HR records, so you don&apos;t enter the
            same people twice.
          </p>
        </div>
      </section>
    </>
  );
}
