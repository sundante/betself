# BetSelf — Dev & Mobile Testing Guide

BetSelf is a **mobile-first web app (PWA)** built with Ionic React (`mode="ios"`), so you can test it immediately in your browser, on your real phone over Wi-Fi, or later inside Xcode via Capacitor.

---

## 1. Quickest Test on Your Mac (30 seconds)

Start the dev server (if not already running):
```bash
npm run dev
```

Open **http://127.0.0.1:5173/** in **Chrome** or **Safari**.
- On desktop screens (> 480px), BetSelf automatically renders inside a centered iPhone frame.
- For true mobile touch & exact iPhone viewport testing in Chrome:
  1. Press `Cmd + Option + I` (opens DevTools)
  2. Press `Cmd + Shift + M` (toggles Device Toolbar)
  3. Select **iPhone 14 Pro** or **390 × 844** from the top dropdown.

---

## 2. Test on Your Real Phone over Wi-Fi (1 minute)

Run Vite with `--host` so devices on the same Wi-Fi can connect:
```bash
npm run dev -- --host
```

Vite prints a **Network** URL (e.g., `http://192.168.1.42:5173`). Open it on your phone:
- **iPhone (Safari):** Tap the **Share** button → **"Add to Home Screen"** to launch BetSelf full-screen like a native iOS app.
- **Note on HTTPS:** Mobile browsers require HTTPS for the Web Speech microphone and native Share Sheet. Deploying to Vercel gives free automatic HTTPS so both work natively on phones.

---

## 3. Core Feature Verification Checklist

1. **Bingo Studio (Onboarding Sheet):**
   - Pick a vibe chip (e.g., `💼 Career Mode`, `💪 Fitness`) to populate a 3×3 card in 1 tap.
   - Or type 2 goals + 1 bad habit in the **2-Line AI Personalizer** and tap **Generate My 2027 Bingo**.
2. **Interactive Bingo Board:**
   - Tap any tile → test **✅ Stamp DONE**, **🎲 Re-roll This Tile**, **✏️ Edit Tile Text**, and **🎯 Make Today's Focus**.
   - Switch between **3×3** and **4×4**, and test all 4 poster theme swatches (`Warm Cream`, `Sunset Coral`, `Matcha Calm`, `Midnight Ink`).
3. **9:16 Story PNG Export:**
   - Tap **Share to Story / Status (9:16)** → verify a crisp `1080×1920` PNG downloads (or opens the native Share Sheet on mobile HTTPS).
4. **Friend Challenge Link:**
   - Tap **Copy Challenge Link**, paste into a new browser tab, tap a tile to cast a `"😂 Bet You Quit This First"` vote, then tap **Now Generate Your 2027 Bingo**.
5. **Reality Check Tab:**
   - Verify Delusion Score %, animated meter, Predicted Quit Date, and Per-Goal Survival Odds.
   - Tap **De-Delusionize Into Today's Plan** to convert goals into tiny daily steps.
6. **Today Tab (Daily Voice Reset):**
   - Verify the sage-green `Never Miss Twice • X% Weekly Momentum` pill.
   - Tap the coral Mic button (or **Type instead**), enter *"Skipped gym today, finished the client deck, only slept 5 hours"*, and tap **Auto-Triage Tomorrow**.
   - Verify the AI Reset Note, Bingo Match stamp button, and updated Top 3 checklist.
7. **Wrap Tab:**
   - Verify the Sunday Reset Card, Earned Weekly Archetype, 3-column stats, and **Share My Week (9:16)** PNG export.

---

## 4. Packaging as a Native iOS / Android App (Capacitor)

When ready to run in Xcode iOS Simulator or submit to the App Store (`capacitor.config.ts` is already configured with `appId: 'app.betself'`):
```bash
npm install @capacitor/core @capacitor/cli @capacitor/ios
npm run build
npx cap add ios
npx cap open ios
```
