"use client";

import * as React from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Eye, EyeOff, X } from "lucide-react";
import { HoverFillLayer, useHoverFill } from "@/components/ui/hover-fill";
import { useMounted } from "@/lib/use-mounted";
import { validateEmail } from "@/lib/validation/contact";
import {
  validateName,
  validatePassword,
  validatePasswordMatch,
} from "@/lib/validation/account";
import { useAccountStore } from "@/store/account-store";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-12 w-full rounded-xl border border-border bg-card px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-secondary lg:h-10";

type PopoverPosition = {
  top: number;
  right: number;
};

function measureAccountPopover(): PopoverPosition {
  const trigger = document.querySelector<HTMLElement>("[data-account-trigger]");
  const rect = trigger?.getBoundingClientRect();
  if (!rect) return { top: 88, right: 24 };
  return {
    top: rect.bottom + 10,
    right: Math.max(16, window.innerWidth - rect.right),
  };
}

type AccountMode = "login" | "register";

function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function useDesktopLayout() {
  return React.useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia("(min-width: 1024px)");
      media.addEventListener("change", onStoreChange);
      return () => media.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => false
  );
}

function PasswordField({
  id,
  label,
  value,
  autoComplete,
  error,
  onChange,
  onBlur,
}: {
  id: string;
  label: string;
  value: string;
  autoComplete: string;
  error?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
}) {
  const [visible, setVisible] = React.useState(false);

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <span className="relative block">
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          className={cn(fieldClass, "pr-12", error && "border-[#b4432a] focus:border-[#b4432a]")}
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
        >
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </span>
      {error && <span className="mt-1 block text-xs font-medium text-[#b4432a]">{error}</span>}
    </div>
  );
}

export function AccountModal() {
  const mounted = useMounted();
  const desktop = useDesktopLayout();
  const isOpen = useAccountStore((state) => state.isOpen);
  const user = useAccountStore((state) => state.user);
  const closeAccount = useAccountStore((state) => state.closeAccount);
  const signIn = useAccountStore((state) => state.signIn);
  const signOut = useAccountStore((state) => state.signOut);

  const closeRef = React.useRef<HTMLButtonElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const [popover, setPopover] = React.useState<PopoverPosition>({ top: 88, right: 24 });
  const [mode, setMode] = React.useState<AccountMode>("login");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const {
    ref: submitRef,
    hovered,
    fill,
    onPointerEnter,
    onPointerLeave,
  } = useHoverFill<HTMLButtonElement>();

  const resetForm = React.useCallback(() => {
    setMode("login");
    setName("");
    setEmail("");
    setPassword("");
    setConfirm("");
    setErrors({});
  }, []);

  const handleClose = React.useCallback(() => {
    resetForm();
    closeAccount();
  }, [closeAccount, resetForm]);

  React.useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    if (!desktop) document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const updatePopover = () => setPopover(measureAccountPopover());
    if (desktop) updatePopover();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (!desktop) return;
      const target = event.target as Node | null;
      if (panelRef.current?.contains(target)) return;
      if ((target as HTMLElement | null)?.closest?.("[data-account-trigger]")) return;
      handleClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", updatePopover);
    window.addEventListener("scroll", updatePopover, true);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", updatePopover);
      window.removeEventListener("scroll", updatePopover, true);
      document.removeEventListener("pointerdown", handlePointerDown);
      previousFocus?.focus?.();
    };
  }, [isOpen, handleClose, desktop]);

  const setFieldError = (field: string, message: string | null) => {
    setErrors((current) => {
      if (!message && !current[field]) return current;
      const next = { ...current };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  };

  const switchMode = (next: AccountMode) => {
    setMode(next);
    setPassword("");
    setConfirm("");
    setErrors({});
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (mode === "register") {
      const nameError = validateName(name);
      if (nameError) next.name = nameError;
    }
    const emailError = validateEmail(email);
    if (emailError) next.email = emailError;
    const passwordError = validatePassword(password);
    if (passwordError) next.password = passwordError;
    if (mode === "register") {
      const confirmError = validatePasswordMatch(password, confirm);
      if (confirmError) next.confirm = confirmError;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    const trimmedEmail = email.trim();
    signIn({
      name: mode === "register" ? name.trim() : trimmedEmail.split("@")[0],
      email: trimmedEmail,
      provider: "email",
    });
    setPassword("");
    setConfirm("");
  };

  if (!mounted) return null;

  const title = user ? "Your account" : mode === "login" ? "Sign in" : "Create account";

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="account-modal"
          className={cn(
            "fixed inset-0 z-[120]",
            desktop ? "pointer-events-none" : "flex items-end justify-center"
          )}
        >
          {!desktop && (
            <motion.div
              aria-hidden
              onClick={handleClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            />
          )}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal={!desktop}
            aria-labelledby="account-modal-title"
            initial={desktop ? { opacity: 0, y: -6 } : { y: "100%" }}
            animate={desktop ? { opacity: 1, y: 0 } : { y: 0 }}
            exit={desktop ? { opacity: 0, y: -6 } : { y: "100%" }}
            transition={
              desktop
                ? { duration: 0.18, ease: [0.22, 1, 0.36, 1] }
                : { type: "spring", stiffness: 340, damping: 34 }
            }
            style={desktop ? { top: popover.top, right: popover.right } : undefined}
            className={cn(
              "pointer-events-auto relative flex w-full flex-col overflow-hidden bg-background text-foreground shadow-2xl",
              desktop
                ? "fixed max-h-[min(32rem,calc(100dvh-6.5rem))] w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-border"
                : "max-h-[92dvh] rounded-t-3xl"
            )}
          >
            <div className="flex justify-center pt-3 lg:hidden" aria-hidden>
              <span className="h-1.5 w-12 rounded-full bg-border" />
            </div>

            <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-3 lg:px-4">
              <div>
                <h2 id="account-modal-title" className="font-heading text-lg lg:text-base">
                  {title}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground lg:hidden">
                  {user
                    ? "You are signed in on this device."
                    : "Sign in to your account, or create one to get started."}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={handleClose}
                aria-label="Close account"
                className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border transition-colors hover:bg-primary hover:text-primary-foreground cursor-pointer lg:size-8"
              >
                <X className="size-4" />
              </button>
            </div>

            {user ? (
              <div className="px-4 py-4">
                <p className="font-heading text-2xl">{user.name}</p>
                <p className="mt-1 text-sm text-foreground/80">
                  {user.provider === "google" ? "Signed in with Google" : user.email}
                </p>
                <Link
                  href="/account"
                  onClick={handleClose}
                  className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground lg:h-10"
                >
                  View account
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    signOut();
                    resetForm();
                  }}
                  className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-full border border-primary text-sm font-bold cursor-pointer lg:h-10"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
                <div className="overflow-y-auto px-4 py-4">
                  <div className="grid grid-cols-2 rounded-full bg-muted p-1">
                    <button
                      type="button"
                      onClick={() => switchMode("login")}
                      className={cn(
                        "h-10 rounded-full text-sm font-bold transition-colors cursor-pointer",
                        mode === "login" ? "bg-primary text-primary-foreground" : "text-foreground/75"
                      )}
                    >
                      Sign in
                    </button>
                    <button
                      type="button"
                      onClick={() => switchMode("register")}
                      className={cn(
                        "h-10 rounded-full text-sm font-bold transition-colors cursor-pointer",
                        mode === "register" ? "bg-primary text-primary-foreground" : "text-foreground/75"
                      )}
                    >
                      Create account
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      signIn({
                        name: "Google user",
                        email: "",
                        provider: "google",
                      })
                    }
                    className="mt-4 flex h-12 w-full items-center justify-center gap-3 rounded-full border border-border bg-card text-sm font-bold text-foreground transition-colors hover:border-primary cursor-pointer lg:h-10"
                  >
                    <GoogleLogo />
                    {mode === "login" ? "Sign in with Google" : "Sign up with Google"}
                  </button>

                  <div className="mt-4 flex items-center gap-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    <span className="h-px flex-1 bg-border" />
                    or
                    <span className="h-px flex-1 bg-border" />
                  </div>

                  {mode === "register" && (
                    <label className="mt-5 block">
                      <span className="mb-1.5 block text-sm font-medium">Name</span>
                      <input
                        id="account-name"
                        value={name}
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        onChange={(event) => {
                          setName(event.target.value);
                          if (errors.name) setFieldError("name", validateName(event.target.value));
                        }}
                        onBlur={() => setFieldError("name", validateName(name))}
                        className={cn(fieldClass, errors.name && "border-[#b4432a] focus:border-[#b4432a]")}
                      />
                      {errors.name && (
                        <span className="mt-1 block text-xs font-medium text-[#b4432a]">{errors.name}</span>
                      )}
                    </label>
                  )}

                  <label className="mt-4 block">
                    <span className="mb-1.5 block text-sm font-medium">Email</span>
                    <input
                      id="account-email"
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
                    {errors.email && (
                      <span className="mt-1 block text-xs font-medium text-[#b4432a]">{errors.email}</span>
                    )}
                  </label>

                  <div className="mt-4">
                    <PasswordField
                      id="account-password"
                      label="Password"
                      value={password}
                      autoComplete={mode === "login" ? "current-password" : "new-password"}
                      error={errors.password}
                      onChange={(value) => {
                        setPassword(value);
                        if (errors.password) setFieldError("password", validatePassword(value));
                        if (errors.confirm && mode === "register") {
                          setFieldError("confirm", validatePasswordMatch(value, confirm));
                        }
                      }}
                      onBlur={() => setFieldError("password", validatePassword(password))}
                    />
                  </div>

                  {mode === "register" && (
                    <div className="mt-4">
                      <PasswordField
                        id="account-confirm"
                        label="Confirm password"
                        value={confirm}
                        autoComplete="new-password"
                        error={errors.confirm}
                        onChange={(value) => {
                          setConfirm(value);
                          if (errors.confirm) setFieldError("confirm", validatePasswordMatch(password, value));
                        }}
                        onBlur={() => setFieldError("confirm", validatePasswordMatch(password, confirm))}
                      />
                    </div>
                  )}
                </div>

                <div className="border-t border-border px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                  <button
                    ref={submitRef}
                    type="submit"
                    onPointerEnter={onPointerEnter}
                    onPointerLeave={onPointerLeave}
                    className={cn(
                      "relative isolate flex h-12 w-full items-center justify-center overflow-hidden rounded-full bg-primary text-sm font-bold transition-colors cursor-pointer lg:h-10",
                      hovered ? "text-secondary-foreground" : "text-primary-foreground"
                    )}
                  >
                    <HoverFillLayer hovered={hovered} fill={fill} className="bg-secondary" />
                    {mode === "login" ? "Sign in" : "Create account"}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
