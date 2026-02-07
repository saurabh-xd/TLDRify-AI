import { useEffect, useState } from "react";

export const MAX_FREE_USES = 2;
const STORAGE_KEY = "tldrify_guest_usage_v1";  //

export const useGuestUsage = () => {
  const [usageCount, setUsageCount] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    setUsageCount(stored ? Number(stored) : 0);
  }, []);

  const incrementUsage = () => {
    setUsageCount(prev => {
      const next = prev + 1;
      localStorage.setItem(STORAGE_KEY, String(next));
      return next;
    });
  };

  const resetUsage = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUsageCount(0);
  };

  return {
    usageCount,
    incrementUsage,
    resetUsage,
    isLimitReached: usageCount >= MAX_FREE_USES,
  };
};
