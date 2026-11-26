# Project architecture rules

- Keep customer-facing report calculations in pure analysis modules, separate from database loading and rendering, so financial totals are independently testable.
- Use the shared PDF logo loader and contained placement for all PDF headers; flatten transparency onto paper and serve D'Praia from a bundled pre-sized copy so phones never generate PDFs without the logo, while other factories keep their own logo URL.
- Keep central AI model calls, authoritative history and allowlisted report tools in authenticated Edge Functions; verify report-management roles and tenant membership server-side before every query because client factory selection is not authorization.
- Store one AI conversation per user and factory, accept only new user text from the browser, and use revision-checked writes so cross-device updates cannot replace another user's history or replay forged tool results.
- Compute central AI report totals in pure server-side analysis with currency cents and Brasília date boundaries; report uncertain payment dates explicitly rather than counting sale values as receipts.
- Revision-lock active central AI requests and release them on completion, error or explicit abort; recover only stale database claims without timer-aborting model calls, so interrupted workers cannot permanently lock a conversation.