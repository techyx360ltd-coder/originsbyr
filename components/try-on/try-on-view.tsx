"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Camera, Heart, ImagePlus, ScanFace, Upload } from "lucide-react";
import { TRY_ON_COPY, TRY_ON_MAX_PHOTO_BYTES } from "@/lib/data/try-on";
import type { Product } from "@/lib/data/products";
import { SizeSelector } from "@/components/product/size-selector";
import { ColorSelector } from "@/components/product/color-selector";
import { SizeGuideDialog } from "@/components/product/detail/size-guide-dialog";
import { useProductPurchase } from "@/components/product/use-product-purchase";
import { Price } from "@/components/ui/price";
import { useWishlistStore } from "@/store/wishlist-store";
import { useMounted } from "@/lib/use-mounted";
import { cn } from "@/lib/utils";

function TryOnProductPanel({ product }: { product: Product }) {
  const purchase = useProductPurchase(product);
  const mounted = useMounted();
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const wishlisted = useWishlistStore((s) => s.productIds.includes(product.id)) && mounted;
  const [sizeGuideOpen, setSizeGuideOpen] = React.useState(false);

  const handleAddToCart = () => {
    purchase.addToCart();
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-muted-foreground">
        {product.category}
      </p>
      <div className="mt-2 flex items-start justify-between gap-3">
        <h2 className="font-heading text-2xl sm:text-3xl">{product.name}</h2>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={wishlisted}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer",
            wishlisted
              ? "border-primary bg-primary text-secondary"
              : "border-border text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground"
          )}
        >
          <Heart className={cn("size-4", wishlisted && "fill-current")} />
        </button>
      </div>

      <p className="mt-3 text-xl font-bold">
        <Price prices={product.price} />
      </p>
      <p className="mt-3 text-sm leading-relaxed text-foreground/80">{product.description}</p>

      <div className="mt-6">
        <ColorSelector
          colors={product.colors}
          value={purchase.color}
          onChange={purchase.selectColor}
          error={purchase.colorError}
        />
      </div>

      <div className="mt-6">
        <SizeSelector
          sizes={product.sizes}
          value={purchase.size}
          onChange={purchase.selectSize}
          error={purchase.sizeError}
          action={
            product.sizes?.length ? (
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="text-sm font-medium text-foreground underline-offset-4 hover:text-secondary hover:underline cursor-pointer"
              >
                Size guide
              </button>
            ) : null
          }
        />
      </div>

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={purchase.atLimit}
        className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
      >
        {purchase.atLimit ? "Maximum already in cart" : "Add to cart"}
      </button>

      <Link
        href={`/product/${product.slug}`}
        className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-full border border-primary text-sm font-bold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        View full details
      </Link>

      <SizeGuideDialog
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        selectedSize={purchase.size}
      />
    </div>
  );
}

export function TryOnView({
  products,
  initialSlug,
  missingProduct,
}: {
  products: Product[];
  initialSlug: string;
  missingProduct: boolean;
}) {
  const router = useRouter();
  const fileRef = React.useRef<HTMLInputElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const streamRef = React.useRef<MediaStream | null>(null);
  const photoUrlRef = React.useRef<string | null>(null);

  const [selectedSlug, setSelectedSlug] = React.useState(initialSlug);
  const [photoUrl, setPhotoUrl] = React.useState<string | null>(null);
  const [cameraOn, setCameraOn] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const selected =
    products.find((product) => product.slug === selectedSlug) ?? products[0] ?? null;

  React.useEffect(() => {
    setSelectedSlug(initialSlug);
  }, [initialSlug]);

  React.useEffect(() => {
    return () => {
      if (photoUrlRef.current) URL.revokeObjectURL(photoUrlRef.current);
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  React.useEffect(() => {
    if (cameraOn && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [cameraOn]);

  const replacePhoto = (nextUrl: string | null) => {
    if (photoUrlRef.current) URL.revokeObjectURL(photoUrlRef.current);
    photoUrlRef.current = nextUrl;
    setPhotoUrl(nextUrl);
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraOn(false);
  };

  const selectProduct = (slug: string) => {
    setSelectedSlug(slug);
    router.replace(`/try-on?product=${encodeURIComponent(slug)}`, { scroll: false });
  };

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose a photo file.");
      return;
    }
    if (file.size > TRY_ON_MAX_PHOTO_BYTES) {
      setError("Choose a photo under 8 MB.");
      return;
    }
    stopCamera();
    replacePhoto(URL.createObjectURL(file));
    setError(null);
  };

  const startCamera = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Camera is not available in this browser. Upload a photo instead.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOn(true);
      setError(null);
    } catch {
      setError("Camera access was not available. You can upload a photo instead.");
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0);
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        replacePhoto(URL.createObjectURL(blob));
        stopCamera();
      },
      "image/jpeg",
      0.92
    );
  };

  if (!selected) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 pb-16 pr-20 sm:px-6 sm:pr-16 lg:px-8 lg:pr-20 lg:pb-24">
        <p className="text-base text-foreground/85">No pieces are available to try on right now.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-16 pr-20 sm:px-6 sm:pr-16 lg:px-8 lg:pr-20 lg:pb-24">
      <div className="max-w-3xl">
        <p className="font-heading text-2xl leading-snug text-foreground sm:text-3xl">
          {TRY_ON_COPY.lead}
        </p>
        <p className="mt-4 text-base leading-relaxed text-foreground/85 sm:text-lg">
          {TRY_ON_COPY.body}
        </p>
        {missingProduct && (
          <p className="mt-3 text-sm font-medium text-foreground">{TRY_ON_COPY.missingProduct}</p>
        )}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start lg:gap-10">
        <section aria-label="Your photo" className="rounded-2xl border border-border bg-card p-4 sm:p-5">
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-muted">
            {cameraOn ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="h-full w-full object-cover"
              />
            ) : photoUrl ? (
              <Image
                src={photoUrl}
                alt="Your try-on photo"
                fill
                unoptimized
                className="object-cover"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                <span className="flex size-16 items-center justify-center rounded-full bg-background">
                  <ScanFace className="size-7 text-secondary" />
                </span>
                <p className="mt-4 font-heading text-2xl">Add your photo</p>
                <p className="mt-2 max-w-xs text-sm text-foreground/75">{TRY_ON_COPY.photoHint}</p>
              </div>
            )}
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => {
              handleFile(event.target.files?.[0]);
              event.target.value = "";
            }}
          />

          <div className="mt-4 flex flex-wrap gap-2">
            {cameraOn ? (
              <>
                <button
                  type="button"
                  onClick={capturePhoto}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground cursor-pointer"
                >
                  <Camera className="size-4" />
                  Take photo
                </button>
                <button
                  type="button"
                  onClick={stopCamera}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-sm font-bold cursor-pointer"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground cursor-pointer"
                >
                  <Upload className="size-4" />
                  {photoUrl ? "Change photo" : "Upload photo"}
                </button>
                <button
                  type="button"
                  onClick={startCamera}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border px-5 text-sm font-bold cursor-pointer"
                >
                  <Camera className="size-4" />
                  Use camera
                </button>
                {photoUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      replacePhoto(null);
                      setError(null);
                    }}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border px-5 text-sm font-bold cursor-pointer"
                  >
                    <ImagePlus className="size-4" />
                    Remove photo
                  </button>
                )}
              </>
            )}
          </div>
          {error && (
            <p role="alert" className="mt-3 text-sm text-[#b4432a]">
              {error}
            </p>
          )}
        </section>

        <div className="space-y-5">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-muted lg:aspect-[4/5]">
            <Image
              src={selected.image}
              alt={selected.name}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-top"
            />
          </div>
          <TryOnProductPanel key={selected.id} product={selected} />
          <p className="text-sm leading-relaxed text-foreground/75">{TRY_ON_COPY.note}</p>
        </div>
      </div>

      <section aria-labelledby="try-on-pieces" className="mt-12">
        <h2 id="try-on-pieces" className="font-heading text-2xl">
          Choose a piece
        </h2>
        <ul className="mt-5 flex gap-3 overflow-x-auto pb-2">
          {products.map((product) => {
            const active = product.slug === selected.slug;
            return (
              <li key={product.id} className="w-28 shrink-0 sm:w-32">
                <button
                  type="button"
                  onClick={() => selectProduct(product.slug)}
                  aria-pressed={active}
                  className={cn(
                    "w-full text-left cursor-pointer",
                    active ? "text-foreground" : "text-foreground/75 hover:text-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "relative block aspect-[3/4] overflow-hidden rounded-xl bg-muted",
                      active && "ring-2 ring-secondary ring-offset-2 ring-offset-background"
                    )}
                  >
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      sizes="128px"
                      className="object-cover object-top"
                    />
                  </span>
                  <span className="mt-2 block text-xs font-bold leading-snug">{product.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
