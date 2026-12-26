"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Clock3,
  CreditCard,
  Lock,
  MapPin,
  Package,
  ShoppingBag,
  Truck,
} from "lucide-react";
import {
  CHECKOUT_COUNTRIES,
  NIGERIA_STATES,
  PICKUP_LOCATION,
  PROMO_CODES,
  addPrices,
  applyPromo,
  mapPrice,
  shippingCost,
  shippingLabel,
  type DeliveryMethod,
  type PaymentMethod,
} from "@/lib/data/checkout";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/data/commerce";
import { cartSubtotal, useCartStore } from "@/store/cart-store";
import { useCurrencyStore } from "@/store/currency-store";
import { Price } from "@/components/ui/price";
import { HoverFillLayer, useHoverFill } from "@/components/ui/hover-fill";
import { useMounted } from "@/lib/use-mounted";
import { PhoneField } from "@/components/checkout/phone-field";
import { getPhoneCountry } from "@/lib/data/phone-countries";
import { validateEmail, validatePhone } from "@/lib/validation/contact";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-12 w-full rounded-xl border border-border bg-card px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-secondary";

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  label: string;
  hint: string;
  marks: string[];
}[] = [
  {
    id: "paystack",
    label: "Paystack",
    hint: "You'll be redirected to Paystack to complete your purchase.",
    marks: ["Verve", "Visa", "Mastercard"],
  },
  {
    id: "card",
    label: "Credit card",
    hint: "Card payments are processed securely by Paystack.",
    marks: ["Visa", "Mastercard", "Amex"],
  },
  {
    id: "apple-pay",
    label: "Apple Pay",
    hint: "Confirm the payment with Apple Pay on your device.",
    marks: ["Apple Pay"],
  },
  {
    id: "paypal",
    label: "PayPal",
    hint: "You'll be redirected to PayPal to complete your purchase.",
    marks: ["PayPal"],
  },
];

interface PlacedOrder {
  id: string;
  email: string;
  method: DeliveryMethod;
}

export function CheckoutView() {
  const mounted = useMounted();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clear);
  const currency = useCurrencyStore((s) => s.currency);

  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [phoneCountry, setPhoneCountry] = React.useState("NG");
  const [marketing, setMarketing] = React.useState(false);
  const [delivery, setDelivery] = React.useState<DeliveryMethod>("ship");
  const [country, setCountry] = React.useState("NG");
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [city, setCity] = React.useState("");
  const [state, setState] = React.useState("Lagos");
  const [postal, setPostal] = React.useState("");
  const [payment, setPayment] = React.useState<PaymentMethod>("paystack");
  const [promoInput, setPromoInput] = React.useState("");
  const [promoCode, setPromoCode] = React.useState<string | null>(null);
  const [promoError, setPromoError] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [summaryOpen, setSummaryOpen] = React.useState(false);
  const [placed, setPlaced] = React.useState<PlacedOrder | null>(null);

  const {
    ref: payRef,
    hovered: payHovered,
    fill: payFill,
    onPointerEnter: onPayEnter,
    onPointerLeave: onPayLeave,
  } = useHoverFill<HTMLButtonElement>();
  const subtotal = cartSubtotal(items);
  const { discount, label: promoLabel } = applyPromo(subtotal, promoCode);
  const shipping = shippingCost({ method: delivery, countryCode: country, state, subtotal });
  const total = addPrices(mapPrice(subtotal, (amount, code) => amount - discount[code]), shipping);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const nigeria = country === "NG";

  const applyPromoCode = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (!PROMO_CODES[code]) {
      setPromoError("That code is not valid.");
      return;
    }
    setPromoCode(code);
    setPromoError("");
  };

  const setFieldError = (field: string, message: string | null) => {
    setErrors((current) => {
      if (!message && !current[field]) return current;
      const next = { ...current };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  };

  const validate = () => {
    const next: Record<string, string> = {};
    const emailError = validateEmail(email);
    const phoneError = validatePhone(phone, phoneCountry);
    if (emailError) next.email = emailError;
    if (phoneError) next.phone = phoneError;
    if (delivery === "ship") {
      if (!firstName.trim()) next.firstName = "Enter a first name.";
      if (!lastName.trim()) next.lastName = "Enter a last name.";
      if (!address.trim()) next.address = "Enter a delivery address.";
      if (!city.trim()) next.city = "Enter a city.";
      if (!state.trim()) next.state = "Enter a state or region.";
    }
    setErrors(next);
    const firstInvalid = Object.keys(next)[0];
    if (firstInvalid) {
      document.getElementById(`checkout-${firstInvalid}`)?.focus();
    }
    return Object.keys(next).length === 0;
  };

  const placeOrder = () => {
    if (!validate()) return;
    const id = `OBR-${Date.now().toString(36).toUpperCase()}`;
    setPlaced({ id, email, method: delivery });
    clearCart();
  };

  if (!mounted) {
    return <div className="mx-auto min-h-[50vh] w-full max-w-7xl px-4 py-16" />;
  }

  if (placed) {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-16 text-center sm:px-6 lg:py-24">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
          <Check className="size-6" />
        </span>
        <h1 className="font-heading mt-6 text-3xl sm:text-4xl">Order received</h1>
        <p className="mt-3 text-base text-foreground/80">
          Thank you. Your order <span className="font-bold">{placed.id}</span> is confirmed.
          A receipt will be sent to {placed.email}.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {placed.method === "pickup"
            ? `${PICKUP_LOCATION.name} will prepare your order for collection.`
            : "We will email tracking details once your order ships."}
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-bold text-primary-foreground"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-col items-center px-4 py-20 text-center">
        <ShoppingBag className="size-10 text-secondary" />
        <h1 className="font-heading mt-5 text-3xl">Your cart is empty</h1>
        <p className="mt-3 text-base text-foreground/80">
          Add a piece you love, then return here to check out.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-bold text-primary-foreground"
        >
          Shop the collection
        </Link>
      </div>
    );
  }

  const summary = (
    <OrderSummary
      items={items}
      itemCount={itemCount}
      subtotal={subtotal}
      discount={discount}
      shipping={shipping}
      total={total}
      shippingName={shippingLabel(delivery, country, state)}
      promoInput={promoInput}
      promoCode={promoCode}
      promoLabel={promoLabel}
      promoError={promoError}
      onPromoInput={setPromoInput}
      onApplyPromo={applyPromoCode}
      onClearPromo={() => {
        setPromoCode(null);
        setPromoInput("");
      }}
    />
  );

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12 lg:pr-24">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-muted-foreground">
            Secure checkout
          </p>
          <h1 className="font-heading mt-2 text-3xl sm:text-4xl">Checkout</h1>
        </div>
        <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
          <Lock className="size-4" />
          Encrypted payment
        </p>
      </div>

      <button
        type="button"
        onClick={() => setSummaryOpen((open) => !open)}
        className="mb-6 flex w-full items-center justify-between rounded-2xl border border-border bg-card px-4 py-3 text-left lg:hidden"
      >
        <span className="text-sm font-bold">
          {summaryOpen ? "Hide" : "Show"} order summary · {itemCount}{" "}
          {itemCount === 1 ? "item" : "items"}
        </span>
        <span className="text-sm font-bold">
          <Price prices={total} />
        </span>
      </button>
      {summaryOpen && <div className="mb-8 lg:hidden">{summary}</div>}

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
        <div className="space-y-8">
          <section>
            <p className="text-center text-sm text-muted-foreground">Express checkout</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPayment("paypal")}
                className="flex h-12 items-center justify-center rounded-xl bg-[#ffc439] text-sm font-bold text-[#003087]"
              >
                PayPal
              </button>
              <button
                type="button"
                onClick={() => setPayment("apple-pay")}
                className="flex h-12 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground"
              >
                Apple Pay
              </button>
            </div>
            <div className="mt-6 flex items-center gap-4 text-xs font-bold tracking-[0.14em] uppercase text-muted-foreground">
              <span className="h-px flex-1 bg-border" />
              Or continue below
              <span className="h-px flex-1 bg-border" />
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h2 className="font-heading text-2xl">Contact</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Field label="Email" error={errors.email} className="sm:col-span-2">
                <input
                  id="checkout-email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={email}
                  aria-invalid={Boolean(errors.email)}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setFieldError("email", validateEmail(e.target.value));
                  }}
                  onBlur={() => setFieldError("email", validateEmail(email))}
                  className={cn(fieldClass, errors.email && "border-[#b4432a] focus:border-[#b4432a]")}
                />
              </Field>
              <PhoneField
                countryCode={phoneCountry}
                value={phone}
                error={errors.phone}
                onCountryChange={(code) => {
                  setPhoneCountry(code);
                  if (errors.phone) setFieldError("phone", validatePhone(phone, code));
                }}
                onValueChange={(value, nextCountryCode) => {
                  setPhone(value);
                  if (errors.phone) {
                    setFieldError("phone", validatePhone(value, nextCountryCode));
                  }
                }}
                onBlur={() => setFieldError("phone", validatePhone(phone, phoneCountry))}
              />
            </div>
            <label className="mt-4 flex items-center gap-2.5 text-sm text-foreground/80">
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="size-4 accent-primary"
              />
              Email me with news and offers
            </label>
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h2 className="font-heading text-2xl">Delivery</h2>
            <div className="mt-4 grid grid-cols-2 rounded-2xl bg-muted p-1">
              {(
                [
                  { id: "ship", label: "Ship", icon: Truck },
                  { id: "pickup", label: "Pickup", icon: MapPin },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setDelivery(id)}
                  aria-pressed={delivery === id}
                  className={cn(
                    "flex h-12 items-center justify-center gap-2 rounded-xl text-sm font-bold transition-colors",
                    delivery === id
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className="size-4" />
                  {label}
                </button>
              ))}
            </div>

            {delivery === "ship" ? (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Field label="Country" className="sm:col-span-2">
                  <select
                    value={country}
                    onChange={(e) => {
                      const nextCountry = e.target.value;
                      setCountry(nextCountry);
                      if (nextCountry !== "NG") setState("");
                      else if (!state) setState("Lagos");
                      if (!phone.trim() && getPhoneCountry(nextCountry).code === nextCountry) {
                        setPhoneCountry(nextCountry);
                      }
                    }}
                    className={fieldClass}
                  >
                    {CHECKOUT_COUNTRIES.map((item) => (
                      <option key={item.code} value={item.code}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="First name" error={errors.firstName}>
                  <input id="checkout-firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} className={fieldClass} autoComplete="given-name" />
                </Field>
                <Field label="Last name" error={errors.lastName}>
                  <input id="checkout-lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} className={fieldClass} autoComplete="family-name" />
                </Field>
                <Field label="Address" error={errors.address} className="sm:col-span-2">
                  <input id="checkout-address" value={address} onChange={(e) => setAddress(e.target.value)} className={fieldClass} autoComplete="street-address" />
                </Field>
                <Field label="City" error={errors.city}>
                  <input id="checkout-city" value={city} onChange={(e) => setCity(e.target.value)} className={fieldClass} autoComplete="address-level2" />
                </Field>
                <Field label={nigeria ? "State" : "State / region"} error={errors.state}>
                  {nigeria ? (
                    <select id="checkout-state" value={state} onChange={(e) => setState(e.target.value)} className={fieldClass}>
                      {NIGERIA_STATES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input id="checkout-state" value={state} onChange={(e) => setState(e.target.value)} className={fieldClass} />
                  )}
                </Field>
                <Field label="Postal code" className="sm:col-span-2">
                  <input value={postal} onChange={(e) => setPostal(e.target.value)} className={fieldClass} autoComplete="postal-code" />
                </Field>
                <div className="sm:col-span-2 rounded-xl bg-muted/70 px-4 py-3 text-sm text-foreground/80">
                  <p className="font-bold text-foreground">{shippingLabel(delivery, country, state)}</p>
                  <p className="mt-1">
                    {shipping.NGN === 0 ? (
                      "Complimentary shipping on this order."
                    ) : (
                      <>
                        <Price prices={shipping} />
                        {nigeria && (
                          <>
                            {" "}
                            · Free on orders over <Price prices={FREE_SHIPPING_THRESHOLD} />
                          </>
                        )}
                      </>
                    )}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-5">
                <p className="text-sm text-muted-foreground">
                  There is 1 location with your item
                  <span className="float-right font-medium text-foreground">Nigeria</span>
                </p>
                <div className="mt-3 rounded-2xl border border-primary/20 bg-accent/40 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-bold">{PICKUP_LOCATION.name}</p>
                      <p className="mt-1 text-sm text-foreground/75">
                        {PICKUP_LOCATION.line1}, {PICKUP_LOCATION.line2}
                      </p>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock3 className="size-3.5" />
                        {PICKUP_LOCATION.readyIn}
                      </p>
                    </div>
                    <span className="text-sm font-bold">FREE</span>
                  </div>
                </div>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h2 className="font-heading text-2xl">Payment</h2>
            <p className="mt-1 text-sm text-muted-foreground">All transactions are secure and encrypted.</p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border">
              {PAYMENT_OPTIONS.map((option, index) => {
                const selected = payment === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setPayment(option.id)}
                    aria-pressed={selected}
                    className={cn(
                      "flex w-full items-center gap-3 px-4 py-4 text-left transition-colors",
                      index > 0 && "border-t border-border",
                      selected ? "bg-accent/50" : "bg-card hover:bg-muted/50"
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-4 shrink-0 items-center justify-center rounded-full border",
                        selected ? "border-primary" : "border-border"
                      )}
                    >
                      {selected && <span className="size-2 rounded-full bg-primary" />}
                    </span>
                    <span className="flex-1 text-sm font-bold">{option.label}</span>
                    <span className="hidden items-center gap-1.5 sm:flex">
                      {option.marks.map((mark) => (
                        <span
                          key={mark}
                          className="rounded-md border border-border bg-background px-2 py-1 text-[10px] font-bold tracking-wide text-muted-foreground"
                        >
                          {mark}
                        </span>
                      ))}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 flex items-start gap-2 rounded-xl bg-muted px-4 py-3 text-sm text-foreground/80">
              <CreditCard className="mt-0.5 size-4 shrink-0" />
              {PAYMENT_OPTIONS.find((option) => option.id === payment)?.hint}
            </p>
          </section>

          <button
            ref={payRef}
            type="button"
            onClick={placeOrder}
            onPointerEnter={onPayEnter}
            onPointerLeave={onPayLeave}
            className={cn(
              "relative isolate flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-primary text-sm font-bold shadow-sm transition-colors",
              payHovered ? "text-secondary-foreground" : "text-primary-foreground"
            )}
          >
            <HoverFillLayer hovered={payHovered} fill={payFill} className="bg-secondary" />
            <Lock className="size-4" />
            Pay <Price prices={total} />
            {currency !== "NGN" && <span className="sr-only">{currency}</span>}
          </button>
          <p className="text-center text-xs text-muted-foreground">
            By placing this order you agree to our{" "}
            <Link href="/terms" className="underline underline-offset-4">
              terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              privacy policy
            </Link>
            .
          </p>
        </div>

        <aside className="hidden lg:sticky lg:top-28 lg:block">{summary}</aside>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-[#b4432a]">{error}</span>}
    </label>
  );
}

function OrderSummary({
  items,
  itemCount,
  subtotal,
  discount,
  shipping,
  total,
  shippingName,
  promoInput,
  promoCode,
  promoLabel,
  promoError,
  onPromoInput,
  onApplyPromo,
  onClearPromo,
}: {
  items: ReturnType<typeof useCartStore.getState>["items"];
  itemCount: number;
  subtotal: ReturnType<typeof cartSubtotal>;
  discount: ReturnType<typeof cartSubtotal>;
  shipping: ReturnType<typeof cartSubtotal>;
  total: ReturnType<typeof cartSubtotal>;
  shippingName: string;
  promoInput: string;
  promoCode: string | null;
  promoLabel: string | null;
  promoError: string;
  onPromoInput: (value: string) => void;
  onApplyPromo: () => void;
  onClearPromo: () => void;
}) {
  const currency = useCurrencyStore((s) => s.currency);
  const mounted = useMounted();
  const code = mounted ? currency : "NGN";

  return (
    <div className="rounded-2xl border border-border bg-muted/40 p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-2xl">Order summary</h2>
        <span className="text-xs font-bold text-muted-foreground">
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </span>
      </div>

      <ul className="mt-5 space-y-4">
        {items.map((item) => (
          <li key={item.key} className="flex items-start gap-3">
            <div className="relative size-16 shrink-0">
              <div className="relative size-full overflow-hidden rounded-xl bg-card">
                <Image src={item.image} alt="" fill sizes="64px" className="object-cover object-top" />
              </div>
              <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {item.quantity}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold leading-snug">{item.name}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {item.size ? `Size ${item.size}` : item.category}
              </p>
            </div>
            <p className="text-sm font-bold">
              <Price
                prices={mapPrice(item.price, (amount) => amount * item.quantity)}
              />
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex gap-2">
        <input
          value={promoInput}
          onChange={(e) => onPromoInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              onApplyPromo();
            }
          }}
          placeholder="Discount code"
          aria-label="Discount code"
          className="h-11 flex-1 rounded-xl border border-border bg-card px-3 text-sm outline-none focus:border-secondary"
        />
        <button
          type="button"
          onClick={onApplyPromo}
          className="h-11 rounded-xl border border-border bg-card px-4 text-sm font-bold transition-colors hover:border-foreground"
        >
          Apply
        </button>
      </div>
      {promoError && <p className="mt-2 text-xs font-medium text-[#b4432a]">{promoError}</p>}
      {promoCode && (
        <p className="mt-2 flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1 font-bold text-[#5f7a5a]">
            <Package className="size-3.5" />
            {promoCode} · {promoLabel}
          </span>
          <button type="button" onClick={onClearPromo} className="underline underline-offset-4">
            Remove
          </button>
        </p>
      )}

      <dl className="mt-5 space-y-2 text-sm">
        <div className="flex justify-between">
          <dt>Subtotal</dt>
          <dd>
            <Price prices={subtotal} />
          </dd>
        </div>
        {discount.NGN > 0 && (
          <div className="flex justify-between text-[#5f7a5a]">
            <dt>Discount</dt>
            <dd>
              −<Price prices={discount} />
            </dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt>{shippingName}</dt>
          <dd>{shipping.NGN === 0 ? "FREE" : <Price prices={shipping} />}</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-border pt-3 text-base font-bold">
          <dt>Total</dt>
          <dd className="text-right">
            <span className="mr-2 text-xs font-medium text-muted-foreground">{code}</span>
            <Price prices={total} />
          </dd>
        </div>
      </dl>
    </div>
  );
}
