import { Hero } from "@/components/home/hero";
import { HeroCurtain } from "@/components/home/hero-curtain";
import { PromoCountdownBanner } from "@/components/home/promo-countdown-banner";
import { ProductLineup } from "@/components/home/product-lineup";
import { PopularSearches } from "@/components/home/popular-searches";
import { ShopTheLook } from "@/components/home/shop-the-look";
import { ClientTestimonials } from "@/components/home/client-testimonials";
import { StackedSection } from "@/components/ui/stacked-section";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroCurtain hero={<Hero />}>
        <PromoCountdownBanner />
        <ProductLineup />
        <StackedSection under={<PopularSearches />}>
          <ShopTheLook />
        </StackedSection>
        <ClientTestimonials />
      </HeroCurtain>
    </main>
  );
}
