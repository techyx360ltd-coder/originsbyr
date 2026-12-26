import {
  getPhoneCountry,
  nationalLengthLabel,
  normalizeNationalDigits,
} from "@/lib/data/phone-countries";

const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const PHONE_CHARS = /^[+]?[\d\s().-]+$/;

export function validateEmail(value: string): string | null {
  const email = value.trim();
  if (!email) return "Enter your email address.";
  if (email.length > 254 || email.includes("..") || !EMAIL_PATTERN.test(email)) {
    return "Enter a valid email address, for example name@email.com.";
  }
  return null;
}

export function validatePhone(value: string, countryCode = "NG"): string | null {
  const phone = value.trim();
  const country = getPhoneCountry(countryCode);

  if (!phone) return "Enter a phone number we can reach you on.";
  if (!PHONE_CHARS.test(phone)) {
    return "Use only numbers, spaces, and + ( ) or - in the phone number.";
  }

  const digits = normalizeNationalDigits(phone, country);
  const [min, max] = Array.isArray(country.nationalLength)
    ? country.nationalLength
    : [country.nationalLength, country.nationalLength];

  if (digits.length < min || digits.length > max) {
    return `Enter a valid ${country.name} phone number, ${nationalLengthLabel(country)} after +${country.dialCode}.`;
  }

  return null;
}
