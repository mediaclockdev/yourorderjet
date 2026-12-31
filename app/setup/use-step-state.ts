import { useState, useSyncExternalStore } from "react";

// Next.js keeps only the 3 most recent routes mounted, so what the user entered lives here until the
// page reloads. Written only by event handlers, never on the server.
const saved = new Map<string, unknown>();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** useState for user-entered data shared between setup steps. Takes values, not updaters. */
export function useStepState<T>(key: string, initial: T) {
  const [fallback] = useState(() => initial);
  const value = useSyncExternalStore(
    subscribe,
    () => (saved.has(key) ? (saved.get(key) as T) : fallback),
    () => fallback,
  );

  function set(next: T) {
    saved.set(key, next);
    listeners.forEach((listener) => listener());
  }

  return [value, set] as const;
}

/** Without "www.", which the Website step shows in front of the field. */
export const DOMAIN_PATTERN =
  "(?![wW]{3}\\.)([a-zA-Z0-9]([a-zA-Z0-9\\-]{0,61}[a-zA-Z0-9])?\\.)+[a-zA-Z]{2,63}";

/** Set on the Website step. On premise puts `url` in its QR codes; it is undefined without a valid domain. */
export function useWebsite() {
  const [hasDomain, setHasDomain] = useStepState("website.hasDomain", true);
  const [domain, setDomain] = useStepState("website.domain", "yourorderjet.com.au");
  const url =
    hasDomain && new RegExp(`^(?:${DOMAIN_PATTERN})$`).test(domain)
      ? `https://www.${domain.toLowerCase()}`
      : undefined;
  return { hasDomain, setHasDomain, domain, setDomain, url };
}

/** Set on sign up or login and shown on the Account Confirmation step. Empty when setup was opened directly. */
export function useAccountEmail() {
  return useStepState("account.email", "");
}

/** Set on the Profile step and shown on the Opening hours step. */
export function useTimezone() {
  return useStepState("profile.timezone", "Australia/Victoria");
}

/** Set on the Location step and shown on the Pickup step. */
export function useRestaurantAddress() {
  return useStepState("location.address", "116 Parkes Road, Melbourne VIC 3000, Australia");
}
