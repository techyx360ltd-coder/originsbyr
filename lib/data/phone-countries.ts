export interface PhoneCountry {
  code: string;
  name: string;
  dialCode: string;
  /** National digits after any leading trunk 0 is removed. */
  nationalLength: number | [number, number];
  placeholder: string;
  /** Most countries write a leading 0 on local numbers. The US and Canada do not. */
  trunkZero: boolean;
}

export const PHONE_COUNTRIES: PhoneCountry[] = [
  { code: "NG", name: "Nigeria", dialCode: "234", nationalLength: 10, placeholder: "803 000 0000", trunkZero: true },
  { code: "AE", name: "United Arab Emirates", dialCode: "971", nationalLength: 9, placeholder: "50 123 4567", trunkZero: true },
  { code: "AU", name: "Australia", dialCode: "61", nationalLength: 9, placeholder: "412 345 678", trunkZero: true },
  { code: "BE", name: "Belgium", dialCode: "32", nationalLength: 9, placeholder: "470 12 34 56", trunkZero: true },
  { code: "CA", name: "Canada", dialCode: "1", nationalLength: 10, placeholder: "416 555 0123", trunkZero: false },
  { code: "CH", name: "Switzerland", dialCode: "41", nationalLength: 9, placeholder: "78 123 45 67", trunkZero: true },
  { code: "CI", name: "Côte d'Ivoire", dialCode: "225", nationalLength: 10, placeholder: "01 23 45 67 89", trunkZero: false },
  { code: "CM", name: "Cameroon", dialCode: "237", nationalLength: 9, placeholder: "6 71 23 45 67", trunkZero: false },
  { code: "DE", name: "Germany", dialCode: "49", nationalLength: [10, 11], placeholder: "1512 3456789", trunkZero: true },
  { code: "EG", name: "Egypt", dialCode: "20", nationalLength: 10, placeholder: "100 123 4567", trunkZero: true },
  { code: "ES", name: "Spain", dialCode: "34", nationalLength: 9, placeholder: "612 345 678", trunkZero: false },
  { code: "FR", name: "France", dialCode: "33", nationalLength: 9, placeholder: "6 12 34 56 78", trunkZero: true },
  { code: "GB", name: "United Kingdom", dialCode: "44", nationalLength: 10, placeholder: "7911 123456", trunkZero: true },
  { code: "GH", name: "Ghana", dialCode: "233", nationalLength: 9, placeholder: "24 123 4567", trunkZero: true },
  { code: "IE", name: "Ireland", dialCode: "353", nationalLength: [7, 10], placeholder: "85 123 4567", trunkZero: true },
  { code: "IN", name: "India", dialCode: "91", nationalLength: 10, placeholder: "98765 43210", trunkZero: true },
  { code: "IT", name: "Italy", dialCode: "39", nationalLength: [9, 10], placeholder: "312 345 6789", trunkZero: false },
  { code: "KE", name: "Kenya", dialCode: "254", nationalLength: 9, placeholder: "712 345678", trunkZero: true },
  { code: "NL", name: "Netherlands", dialCode: "31", nationalLength: 9, placeholder: "6 12345678", trunkZero: true },
  { code: "PT", name: "Portugal", dialCode: "351", nationalLength: 9, placeholder: "912 345 678", trunkZero: false },
  { code: "QA", name: "Qatar", dialCode: "974", nationalLength: 8, placeholder: "3312 3456", trunkZero: false },
  { code: "SA", name: "Saudi Arabia", dialCode: "966", nationalLength: 9, placeholder: "50 123 4567", trunkZero: true },
  { code: "US", name: "United States", dialCode: "1", nationalLength: 10, placeholder: "202 555 0147", trunkZero: false },
  { code: "ZA", name: "South Africa", dialCode: "27", nationalLength: 9, placeholder: "82 123 4567", trunkZero: true },
];

const PHONE_COUNTRY_BY_CODE = new Map(PHONE_COUNTRIES.map((country) => [country.code, country]));

export function getPhoneCountry(code: string): PhoneCountry {
  return PHONE_COUNTRY_BY_CODE.get(code) ?? PHONE_COUNTRIES[0];
}

export function findPhoneCountryByDial(digits: string, preferredCode?: string): PhoneCountry | undefined {
  const preferred = preferredCode ? PHONE_COUNTRY_BY_CODE.get(preferredCode) : undefined;
  if (preferred && digits.startsWith(preferred.dialCode)) return preferred;

  const matches = PHONE_COUNTRIES.filter((country) => digits.startsWith(country.dialCode));
  if (matches.length === 0) return undefined;

  const longest = Math.max(...matches.map((country) => country.dialCode.length));
  const candidates = matches.filter((country) => country.dialCode.length === longest);

  // +1 is shared by Canada and the United States.
  if (candidates.length > 1 && longest === 1) {
    return candidates.find((country) => country.code === "US") ?? candidates[0];
  }

  return candidates[0];
}

export function nationalLengthLabel(country: PhoneCountry): string {
  const [min, max] = Array.isArray(country.nationalLength)
    ? country.nationalLength
    : [country.nationalLength, country.nationalLength];
  return min === max ? `${min} digits` : `${min} to ${max} digits`;
}

/** Digits of the national number, with country code and trunk 0 removed. */
export function normalizeNationalDigits(value: string, country: PhoneCountry): string {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);

  if (digits.startsWith(country.dialCode) && digits.length > country.dialCode.length) {
    const withoutDial = digits.slice(country.dialCode.length);
    const expected = Array.isArray(country.nationalLength)
      ? country.nationalLength[1]
      : country.nationalLength;
    if (withoutDial.length >= expected - 1) digits = withoutDial;
  }

  if (country.trunkZero && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

export function parsePhoneInput(
  raw: string,
  currentCountryCode: string
): { countryCode: string; national: string } {
  const trimmed = raw.trim();
  const international = trimmed.startsWith("+") || trimmed.startsWith("00");
  if (!international) return { countryCode: currentCountryCode, national: raw };

  let digits = trimmed.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);

  const match = findPhoneCountryByDial(digits, currentCountryCode);
  if (!match) return { countryCode: currentCountryCode, national: raw };

  return {
    countryCode: match.code,
    national: digits.slice(match.dialCode.length),
  };
}
