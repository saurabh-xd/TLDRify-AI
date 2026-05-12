# Guest Session Limit Bypass — Bug Report & Fix Summary

## The Bug

An open source project (`tldrify`) uses `localStorage` to track guest usage limits on the client side. The counter is stored under the key `tldrify_guest_usage_v1` and enforced entirely in the browser via a React hook (`useGuestUsage`).

Since the user has full control over their own browser storage, they can reset the counter at any time — via DevTools or clearing site data — and bypass the 2-use guest limit indefinitely, making unlimited API calls without creating an account.

---

## Vulnerable Code

```typescript
const STORAGE_KEY = "tldrify_guest_usage_v1";
export const MAX_FREE_USES = 2;

const resetUsage = () => {
  localStorage.removeItem(STORAGE_KEY); // anyone can call this
  setUsageCount(0);
};
```

The `resetUsage` function and the `isLimitReached` check are both fully client-controlled — there is zero server-side enforcement.

---

## Root Cause

**Client-side rate limiting is not real rate limiting.** Any logic that relies on the browser (localStorage, cookies, sessionStorage) to enforce usage limits can be bypassed by the user. This is security through obscurity.

---

## Proper Fix (Server-Side)

The enforcement must live on the backend. Three approaches:

### 1. IP-Based Rate Limiting *(Simplest)*
```typescript
import rateLimit from "express-rate-limit";

const limiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000, // 24 hours
  max: 2,
  keyGenerator: (req) => req.ip,
  message: { error: "Guest limit reached. Please sign up to continue." }
});
```

### 2. Browser Fingerprinting
Use `@fingerprintjs/fingerprintjs` to generate a stable fingerprint, store it server-side with a usage counter.

### 3. Signed Server-Issued Token
Issue a signed JWT with `usageCount` embedded. The server increments and re-signs it — the client can't tamper with it without the secret key.

### Frontend (Display Only)
The frontend hook should become display-only; actual enforcement comes from the API response:
```typescript
const incrementUsage = async () => {
  const res = await fetch("/api/use", { method: "POST" });
  if (res.status === 429) {
    setLimitReached(true);
    return false;
  }
  setUsageCount(prev => prev + 1);
  return true;
};
```

---

## Quick Band-Aid Fix (No Backend Available)

If a backend is not available, using **multiple storage mechanisms together** adds friction (though it's not a real fix):

```typescript
const getCount = () => {
  const local = Number(localStorage.getItem(STORAGE_KEY) || 0);
  const cookie = Number(getCookie(COOKIE_KEY) || 0);
  return Math.max(local, cookie); // take the higher value
};

const setCount = (n: number) => {
  localStorage.setItem(STORAGE_KEY, String(n));
  setCookie(COOKIE_KEY, String(n), 7); // 7-day cookie
};
```

The user now has to clear **both** localStorage and cookies to reset — most casual users won't bother, but it will not stop a determined person.

---

## Simplest Real Fix (~10 lines)

If there is any backend at all, a single endpoint solves it:

```typescript
// POST /api/guest-use
app.post("/api/guest-use", (req, res) => {
  const ip = req.ip;
  const count = ipUsageMap.get(ip) || 0;

  if (count >= MAX_FREE_USES) {
    return res.status(429).json({ error: "Limit reached" });
  }

  ipUsageMap.set(ip, count + 1);
  res.json({ usageCount: count + 1 });
});
```

---

## How to Report (Open Source)

- Check for a `SECURITY.md` file in the repo for a responsible disclosure policy.
- If none exists, open a **GitHub Issue** — this is not a critical vulnerability (no private data exposed, no impact on other users), so a public issue is appropriate.
- Include: steps to reproduce (clear localStorage → reuse), the vulnerable code snippet, and a suggested fix.

---

## Summary Table

| Approach | Effort | Effectiveness |
|---|---|---|
| Multi-storage (localStorage + cookie) | Very Low | Low — friction only |
| IP-based rate limiting (server) | Low | Medium — bypassable with VPN/proxies |
| Fingerprint-based (server) | Medium | Medium-High |
| Signed server token | Medium | High |
| Auth-gated API (accounts only) | High | Complete fix |
