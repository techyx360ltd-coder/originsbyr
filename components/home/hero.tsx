import Image from "next/image";
import Link from "next/link";
import { HERO_CONTENT, type HeroOffer, type HeroTone } from "@/lib/data/hero";
import { HeroFeatureSlider } from "@/components/home/hero-feature-slider";
import { Price } from "@/components/ui/price";
import { HoverFillPill } from "@/components/ui/hover-fill";

const TONE_BG: Record<HeroTone, string> = {
  sage: "bg-[#7d8771]",
  terracotta: "bg-[#a65d3f]",
  cocoa: "bg-[#4a3022]",
};

function OfferCard({ offer }: { offer: HeroOffer }) {
  return (
    <Link
      href={offer.cta.href}
      className={`group relative flex min-h-[220px] flex-1 overflow-hidden rounded-xl ${TONE_BG[offer.tone]} text-[#faf7f2]`}
    >
      <div className="absolute inset-y-0 right-0 w-[55%] [mask-image:linear-gradient(to_right,transparent,black_45%)]">
        <Image
          src={offer.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 180px, 50vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div className="relative z-10 flex w-[62%] flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="font-heading text-lg leading-snug sm:text-xl">{offer.title}</h3>
          <p className="mt-2 text-sm text-[#faf7f2]/85">
            Starting at <Price prices={offer.startingPrice} />
          </p>
        </div>
        <HoverFillPill className="mt-6 self-start px-5 py-2 text-sm">
          {offer.cta.label}
        </HoverFillPill>
      </div>
    </Link>
  );
}

export function Hero() {
  const { features, spotlight, offers } = HERO_CONTENT;

  return (
    <section aria-label="Featured" className="mx-auto w-full max-w-7xl px-4 pt-6 pb-10 sm:px-6 lg:px-8 lg:pt-8">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:h-[600px] lg:grid-cols-[2fr_1fr_1fr]">
        {/* Feature card — auto-sliding carousel */}
        <HeroFeatureSlider slides={features} />

        {/* Spotlight card */}
        <Link
          href={spotlight.cta.href}
          className={`group relative flex min-h-[460px] flex-col overflow-hidden rounded-xl ${TONE_BG[spotlight.tone]} text-[#faf7f2] lg:min-h-0`}
        >
          <div className="relative z-10 flex flex-col items-center px-6 pt-8 text-center">
            <p className="text-xs font-bold tracking-[0.18em] uppercase">{spotlight.eyebrow}</p>
            <h2 className="font-heading mt-3 text-3xl leading-tight">{spotlight.title}</h2>
            <HoverFillPill className="mt-5 px-7 py-3 text-sm">{spotlight.cta.label}</HoverFillPill>
          </div>
          <div className="relative mt-6 flex-1 [mask-image:linear-gradient(to_bottom,transparent,black_25%)]">
            <Image
              src={spotlight.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </Link>

        {/* Offer cards */}
        <div className="flex flex-col gap-3">
          {offers.map((offer) => (
            <OfferCard key={offer.title} offer={offer} />
          ))}
        </div>
      </div>
    </section>
  );
}
