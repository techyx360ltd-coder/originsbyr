"use client";

import * as React from "react";
import { PhoneField } from "@/components/checkout/phone-field";
import { HoverFillLayer, useHoverFill } from "@/components/ui/hover-fill";
import { CONTACT_SUBJECTS, type ContactSubject } from "@/lib/data/contact";
import { validateEmail, validatePhone } from "@/lib/validation/contact";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-12 w-full rounded-xl border border-border bg-card px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-secondary";

export function ContactForm({ initialSubject }: { initialSubject: ContactSubject }) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [phoneCountry, setPhoneCountry] = React.useState("NG");
  const [subject, setSubject] = React.useState<ContactSubject>(initialSubject);
  const [message, setMessage] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [sentTo, setSentTo] = React.useState<string | null>(null);

  const {
    ref: submitRef,
    hovered,
    fill,
    onPointerEnter,
    onPointerLeave,
  } = useHoverFill<HTMLButtonElement>();

  const setFieldError = (field: string, messageText: string | null) => {
    setErrors((current) => {
      if (!messageText && !current[field]) return current;
      const next = { ...current };
      if (messageText) next[field] = messageText;
      else delete next[field];
      return next;
    });
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Enter your name.";
    const emailError = validateEmail(email);
    if (emailError) next.email = emailError;
    if (phone.trim()) {
      const phoneError = validatePhone(phone, phoneCountry);
      if (phoneError) next.phone = phoneError;
    }
    if (message.trim().length < 12) next.message = "Tell us a little more so we can help.";
    setErrors(next);
    const firstInvalid = Object.keys(next)[0];
    if (firstInvalid) document.getElementById(`contact-${firstInvalid}`)?.focus();
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setSentTo(email.trim());
  };

  if (sentTo) {
    return (
      <div className="rounded-2xl border border-border bg-card px-6 py-10 text-center">
        <h2 className="font-heading text-2xl">Message received</h2>
        <p className="mt-3 text-sm leading-relaxed text-foreground/80">
          Thank you. We will reply to {sentTo}.
        </p>
        <button
          type="button"
          onClick={() => {
            setSentTo(null);
            setMessage("");
          }}
          className="mt-6 inline-flex h-12 items-center justify-center rounded-full border border-primary px-7 text-sm font-bold cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Name</span>
          <input
            id="contact-name"
            value={name}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            onChange={(event) => {
              setName(event.target.value);
              if (errors.name && event.target.value.trim().length >= 2) setFieldError("name", null);
            }}
            onBlur={() => setFieldError("name", name.trim().length < 2 ? "Enter your name." : null)}
            className={cn(fieldClass, errors.name && "border-[#b4432a] focus:border-[#b4432a]")}
          />
          {errors.name && <span className="mt-1 block text-xs font-medium text-[#b4432a]">{errors.name}</span>}
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Email</span>
          <input
            id="contact-email"
            type="email"
            value={email}
            autoComplete="email"
            inputMode="email"
            aria-invalid={Boolean(errors.email)}
            onChange={(event) => {
              setEmail(event.target.value);
              if (errors.email) setFieldError("email", validateEmail(event.target.value));
            }}
            onBlur={() => setFieldError("email", validateEmail(email))}
            className={cn(fieldClass, errors.email && "border-[#b4432a] focus:border-[#b4432a]")}
          />
          {errors.email && <span className="mt-1 block text-xs font-medium text-[#b4432a]">{errors.email}</span>}
        </label>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <PhoneField
          id="contact-phone"
          label="Phone (optional)"
          className="min-w-0"
          countryCode={phoneCountry}
          value={phone}
          error={errors.phone}
          onCountryChange={(code) => {
            setPhoneCountry(code);
            if (errors.phone && phone.trim()) setFieldError("phone", validatePhone(phone, code));
          }}
          onValueChange={(value, nextCountryCode) => {
            setPhone(value);
            if (errors.phone) {
              setFieldError("phone", value.trim() ? validatePhone(value, nextCountryCode) : null);
            }
          }}
          onBlur={() => setFieldError("phone", phone.trim() ? validatePhone(phone, phoneCountry) : null)}
        />

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Subject</span>
          <select
            id="contact-subject"
            value={subject}
            onChange={(event) => setSubject(event.target.value as ContactSubject)}
            className={fieldClass}
          >
            {CONTACT_SUBJECTS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-4 block">
        <span className="mb-1.5 block text-sm font-medium">Message</span>
        <textarea
          id="contact-message"
          value={message}
          rows={5}
          aria-invalid={Boolean(errors.message)}
          onChange={(event) => {
            setMessage(event.target.value);
            if (errors.message && event.target.value.trim().length >= 12) setFieldError("message", null);
          }}
          onBlur={() =>
            setFieldError("message", message.trim().length < 12 ? "Tell us a little more so we can help." : null)
          }
          className={cn(
            "min-h-32 w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-secondary",
            errors.message && "border-[#b4432a] focus:border-[#b4432a]"
          )}
        />
        {errors.message && (
          <span className="mt-1 block text-xs font-medium text-[#b4432a]">{errors.message}</span>
        )}
      </label>

      <button
        ref={submitRef}
        type="submit"
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        className={cn(
          "relative isolate mt-6 flex h-12 w-full items-center justify-center overflow-hidden rounded-full bg-primary text-sm font-bold transition-colors cursor-pointer",
          hovered ? "text-secondary-foreground" : "text-primary-foreground"
        )}
      >
        <HoverFillLayer hovered={hovered} fill={fill} className="bg-secondary" />
        Send message
      </button>
    </form>
  );
}
