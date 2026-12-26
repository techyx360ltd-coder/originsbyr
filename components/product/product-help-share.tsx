"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Headset, Link2 } from "lucide-react";
import { useMounted } from "@/lib/use-mounted";

const iconButton =
  "flex size-8 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground";

export function ProductHelpShare({
  slug,
  name,
  onNavigate,
}: {
  slug: string;
  name: string;
  onNavigate?: () => void;
}) {
  const mounted = useMounted();
  const [linkCopied, setLinkCopied] = React.useState(false);
  const copiedTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(
    () => () => {
      if (copiedTimer.current) clearTimeout(copiedTimer.current);
    },
    []
  );

  const shareUrl = `${mounted ? window.location.origin : ""}/product/${slug}`;
  const shareText = encodeURIComponent(`Check out ${name} on Origins by R`);
  const encodedUrl = encodeURIComponent(shareUrl);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/product/${slug}`);
      setLinkCopied(true);
      if (copiedTimer.current) clearTimeout(copiedTimer.current);
      copiedTimer.current = setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      // Clipboard can be blocked by the browser.
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
      <Link
        href="/contact"
        onClick={onNavigate}
        className="inline-flex items-center gap-2 font-medium text-foreground transition-colors hover:text-secondary"
      >
        <Headset className="size-4" />
        Need help?
      </Link>

      <div className="flex items-center gap-2" aria-label="Share product">
        <a
          href={`https://wa.me/?text=${shareText}%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on WhatsApp"
          title="Share on WhatsApp"
          className={iconButton}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-3.5" aria-hidden="true">
            <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
            <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
          </svg>
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Facebook"
          title="Share on Facebook"
          className={iconButton}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
            <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.3-.04-1.31-.14-2.49-.14-2.46 0-4.15 1.5-4.15 4.26V9.6H7.37v3.2h2.78V21h3.35z" />
          </svg>
        </a>
        <a
          href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X"
          title="Share on X"
          className={iconButton}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-3" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>
        <button
          type="button"
          onClick={handleCopyLink}
          aria-label={linkCopied ? "Link copied" : "Copy product link"}
          title={linkCopied ? "Link copied" : "Copy link"}
          className={`${iconButton} cursor-pointer`}
        >
          {linkCopied ? <Check className="size-3.5 text-secondary" /> : <Link2 className="size-3.5" />}
        </button>
      </div>
    </div>
  );
}
