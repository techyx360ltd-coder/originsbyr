import * as React from "react";

/**
 * Pins the `under` content at the top (below the fixed header) while the
 * `children` section rises over it with rounded corners and a soft shadow.
 */
export function StackedSection({
  under,
  children,
}: {
  under: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <div className="sticky top-16 sm:top-20 z-0">{under}</div>

      <div className="relative z-10 overflow-hidden rounded-t-3xl bg-background">
        {children}
      </div>
    </div>
  );
}
