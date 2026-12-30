# BetSelf — Project Status & Build Plan

**Tagline:** *Bet on yourself. Become your better self.*  
**Stack:** Vite + React + TypeScript + Ionic React (`@ionic/react` in `mode="ios"`, zero Tailwind) + `html-to-image` + Vercel Gemini API Proxy + Capacitor (`app.betself`).

---

## Current Build Status

| Area | Status | Notes |
| --- | --- | --- |
| Core Ionic iOS App Shell & 4 Tabs | Built | `Bingo`, `Reality Check`, `Today`, `Wrap` |
| 2027 Warm Editorial iOS Design System | Polishing | Upgrading to ultra-crisp native iOS HIG inset grouped lists, sheet sizing, and zero-clipping desktop frame |
| 2027 Bingo Studio & Interactive Board | Built | 1-Tap Vibe Picker, 2-Line AI Personalizer, 3×3 / 4×4 toggle, 4 themes, tile ActionSheet |
| 9:16 Retina Story Poster Export (1080×1920) | Built | Bingo, Reality Check, and Weekly Wrap posters via `html-to-image` + Web Share API / PNG fallback |
| Stateless Friend Challenge Links (`?challenge=`) | Built | Friends view card & vote `"😂 Bet You Quit This First"` |
| 2027 Reality Check (Resolution Autopsy) | Built | Delusion Score meter, Predicted Quit Date, Per-Goal Survival Odds, De-Delusionize to Today |
| 30-Second Daily Voice Reset (`Today`) | Built | Anti-streak `Never Miss Twice` momentum, Web Speech API + text fallback, AI Top 3 triage |
| Weekly Mini-Wrapped (`Wrap`) | Built | Earned Weekly Archetype, Momentum %, Tiles Done, Micro-Wins, 9:16 share |
| Secure Gemini Proxy (`api/generate.ts`) | Built | Server-side `GEMINI_API_KEY`, IP rate limiting, rich offline fallback engine |
| PWA + OpenGraph + Capacitor Config | Built | `manifest.json`, iOS PWA meta tags, OG preview card, `capacitor.config.ts` |

---

## Active Polish & Next Milestones

### Completed (UI Polish Pass)
- [x] Identify and fix Ionic `IonModal` 600px desktop width overflow clipping inside the 393px iPhone preview frame.
- [x] Upgrade `CreationSheet` and `FriendChallengeModal` to crisp native iOS HIG bottom sheets (compact header, circular iOS close button, warm inset grouped cards, 4-column swatch grid, sticky frosted `IonFooter` CTA).
- [x] Add authentic iPhone 15 Pro bezel, status bar, Dynamic Island preview on desktop, and frosted `IonFooter` share dock on the Bingo screen.

### Up Next (Post-MVP)
- [ ] Deploy to Vercel with `GEMINI_API_KEY` for live HTTPS mobile testing (enables native iOS Safari microphone & Web Share sheet).
- [ ] Plug in Supabase / Firebase backend for real-time multiplayer friend bet tallies across devices.
- [ ] Package native iOS & Android builds via Capacitor (`npx cap add ios && npx cap add android`).
