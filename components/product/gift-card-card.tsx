import Image from "next/image";
import Link from "next/link";
import type { GiftCard } from "@/lib/data/gift-cards";
import { Price } from "@/components/ui/price";

export function GiftCardCard({ giftCard }: { giftCard: GiftCard }) {
  return (
    <Link
      href={`/gift-cards/${giftCard.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow duration-300 hover:shadow-lg"
    >
      <div className="relative aspect-[1024/726] overflow-hidden bg-primary">
        <Image
          src={giftCard.image}
          alt={giftCard.name}
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-muted-foreground">
          {giftCard.brand}
        </p>
        <h3 className="mt-2 text-sm font-bold leading-snug text-card-foreground transition-colors group-hover:text-secondary sm:text-base">
          {giftCard.name}
        </h3>
        <p className="mt-1.5 text-sm text-muted-foreground">
          From{" "}
          <span className="font-semibold text-card-foreground">
            <Price prices={giftCard.startingPrice} />
          </span>
        </p>
      </div>
    </Link>
  );
}
