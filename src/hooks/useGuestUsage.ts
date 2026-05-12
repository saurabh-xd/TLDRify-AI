import { useState } from "react";

export const MAX_FREE_USES = 2;

/**
 * Display-only hook — tracks guest usage count for UI feedback.
 * Actual enforcement lives server-side in /api/ai (IP-based rate limiting).
 * The client CANNOT bypass the limit by clearing localStorage or cookies.
 */
export const useGuestUsage = () => {
  const [usageCount, setUsageCount] = useState(0);

  /** Call this after a successful (non-429) API response for a guest. */
  const incrementUsage = () => {
    setUsageCount((prev) => Math.min(prev + 1, MAX_FREE_USES));
  };

  /** Reset display counter (e.g. when user signs in). */
  const resetUsage = () => {
    setUsageCount(0);
  };

  return {
    usageCount,
    incrementUsage,
    resetUsage,
    isLimitReached: usageCount >= MAX_FREE_USES,
  };
};
