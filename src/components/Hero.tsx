import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { software } from "@/lib/site";

const doors = [
  {
    href: "#one-punch",
    title: software.onePunch.name,
    text: software.onePunch.kind,
    image: software.onePunch.icon,
    className: "bg-punch",
  },
  {
    href: "#one-patrol",
    title: software.onePatrol.name,
    text: software.onePatrol.kind,
    image: software.onePatrol.icon,
    className: "bg-patrol",
  },
  {
    href: "#equipment",
    title: "Equipment",
    text: "Biometrics, CCTV and networking",
    image: "/products/zkteco-bio-1.jpeg",
    photo: true,
    className: "bg-ink",
  },
];

export function Hero() {
  return (
    <section id="home" className="bg-ink pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="animate-fade-up grid items-end gap-8 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
            Run your workforce. Secure your sites.
          </h1>
          <div>
            <p className="text-base leading-relaxed text-pretty text-white/80 sm:text-lg">
              We make One Punch for HR and payroll and One Patrol for guard tours, and we sell the
              biometric, CCTV and networking equipment your business needs.
            </p>
            <a
              href="#contact"
              className="mt-7 inline-flex rounded-full bg-brand px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
            >
              Request a Quote
            </a>
          </div>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-3 lg:mt-20 lg:gap-6">
          {doors.map((door) => (
            <li key={door.href}>
              <a
                href={door.href}
                className={`group relative flex h-44 flex-col justify-end overflow-hidden rounded-2xl p-6 text-white md:h-80 lg:h-96 lg:p-8 ${door.className}`}
              >
                {door.photo ? (
                  <>
                    <Image
                      src={door.image}
                      alt=""
                      fill
                      priority
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
                  </>
                ) : (
                  <Image
                    src={door.image}
                    alt=""
                    width={512}
                    height={512}
                    priority
                    className="absolute top-1/2 right-0 size-44 -translate-y-1/2 md:top-0 md:right-auto md:left-1/2 md:size-60 md:-translate-x-1/2 md:translate-y-0 lg:size-72"
                  />
                )}
                <span className="relative flex items-end justify-between gap-4">
                  <span>
                    <span className="block text-2xl font-semibold tracking-tight">{door.title}</span>
                    <span className="mt-1 block max-w-44 text-sm text-white/90 md:max-w-none">
                      {door.text}
                    </span>
                  </span>
                  <ArrowDown
                    className="hidden size-5 shrink-0 transition-transform group-hover:translate-y-1 md:block"
                    aria-hidden
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
