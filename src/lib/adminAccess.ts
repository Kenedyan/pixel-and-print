const ADMIN_UNLOCK_KEY = "pixelprint_admin_unlocked";

/**
 * Checks whether the hidden admin login has been unlocked in this tab session.
 */
export function isAdminUnlocked(): boolean {
  if (typeof window === "undefined") return false;
  return window.sessionStorage.getItem(ADMIN_UNLOCK_KEY) === "true";
}

/**
 * Marks the hidden admin login as unlocked for the current tab session.
 */
export function unlockAdmin(): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(ADMIN_UNLOCK_KEY, "true");
}

/**
 * Clears the hidden admin unlock flag for the current tab session.
 */
export function lockAdmin(): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(ADMIN_UNLOCK_KEY);
}
