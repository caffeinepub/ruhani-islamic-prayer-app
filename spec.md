# Ruhani Islamic Prayer App

## Current State
Fully working app with 3 tabs (Tasbeeh, Duas, Settings) and dark navy/gold theme. Has Amiri font, gold color scheme (#c9a84c), basic animations, 35 duas in data layer, localStorage favorites, vibration/sound toggles, and a progress ring counter. Basic but functional design.

## Requested Changes (Diff)

### Add
- Animated splash screen (3 seconds): black bg → SVG crescent moon draws itself → stars appear → Arabic title fades in with gold glow → "RUHANI" letter by letter → Bismillah fades in → dissolve to app
- Global animated star field (40 tiny white dots with twinkling opacity animation)
- Islamic geometric star pattern SVG as full-screen background watermark (gold, opacity 0.04)
- Soft golden radial glow in center of each screen (candlelight, opacity 0.08)
- Mosque dome silhouette SVG at very bottom of every screen (dark teal, barely visible)
- Tasbeeh: 3-ring counter system (outer rotating gold ring, middle progress arc, inner glow ring)
- Tasbeeh: Slot-machine style number flip animation on increment
- Tasbeeh: Golden ripple wave from tap point on each press
- Tasbeeh: Dhikr chips with glass morphism pill style + ✦ star icon
- Tasbeeh: Completion celebration — gold particles burst + مَا شَاءَ اللَّهُ in center + ✦ confetti fall
- Tasbeeh: Session total shown top right
- Tasbeeh: Transliteration + meaning shown in header area per dhikr
- Duas: Search bar with gold glow focus effect
- Duas: Category pills with emoji icons, horizontal scroll within page
- Duas: ❤️ Favorites filter as category pill (not separate button)
- Duas: Staggered card slide-up + fade-in animation on load
- Duas: Share button on each card (copies dua text to clipboard)
- Duas: Source badge in emerald green pill style
- Settings: Gold crescent icon + "Ruhani" + v1.0 emerald badge at top
- Settings: ✦ section headers in gold
- Settings: Arabic blessing + "Made with love for the Ummah" at bottom
- Bottom nav: Custom SVG icons (tasbih beads, open book, gear with Islamic star)
- Bottom nav: Gold oval glow behind active icon
- Bottom nav: Tab press scale bounce animation
- New Google Fonts: Cinzel Decorative + Nunito (300, 200 weights) via @import

### Modify
- Color system: Replace #0b1120 with #04080f (deep) / #080f1e (mid). Gold from #c9a84c to #d4a843 primary / #f0c84a bright. Text to #f5efe0 white / #c8b48a cream / #7a6e56 muted.
- Background: Replace flat dark bg with layered: stars + geometric watermark + radial glow + mosque silhouette
- Tasbeeh counter button: Replace simple circle with legendary 3-ring system, 220px center circle, 90px counter number, dark radial gradient center
- Tasbeeh chips: Glass morphism pills (backdrop-filter blur), gold gradient border when selected
- Tasbeeh completion: Replace simple "Completed!" with full golden celebration moment
- Duas header: Add اَلدُّعَاء Arabic title + "SUPPLICATIONS" in Cinzel + crescent+star SVG
- Duas cards: Add 3px left gold gradient bar, subtle gold top border glow, 28px Arabic text with gold text-shadow, heart pop animation on favorite toggle
- Settings toggles: Change ON color from gold to emerald #1a7a5e
- Settings target buttons: Selected = gold gradient background
- Bottom nav: Background #020810, top gold gradient line separator
- Typography: Arabic display Amiri Bold 38-42px, English display Cinzel Decorative, body Nunito 300
- index.css: Add all new animations, import Cinzel Decorative + Nunito from Google Fonts

### Remove
- Separate favorites toggle button in Duas header (merge into category pills as ❤️ Favorites)
- Plain background colors on screens (replaced by layered background system)

## Implementation Plan
1. Update index.css: new Google Fonts imports, color variables, star-field animation, twinkle keyframes, ripple keyframes, flip-counter keyframes, particle burst keyframes, confetti fall keyframes, stagger card animations
2. Create GlobalBackground component: star field canvas/divs, geometric SVG watermark, radial glow overlay, mosque dome SVG at bottom
3. Create SplashScreen component: full animation sequence with SVG crescent drawing, star appearance, title fade, dissolve transition
4. Rewrite App.tsx: add SplashScreen state, wrap tabs in GlobalBackground, redesign bottom nav with custom SVGs + gold glow + bounce animation
5. Rewrite TasbeehTab.tsx: 3-ring SVG counter (outer rotating ring, progress arc, inner glow), 220px center circle, slot-machine number flip, ripple on tap, dhikr chips as glass pills, completion celebration overlay with particles + مَا شَاءَ اللَّهُ + confetti, session total top right
6. Rewrite DuasTab.tsx: new header with Arabic title + Cinzel subtitle + crescent SVG, search bar with gold focus glow, category pills with emojis including ❤️ Favorites, staggered card animations, upgraded DuaCard with gold bar + source badge + heart pop + share button
7. Rewrite SettingsTab.tsx: crescent icon header + version badge, ✦ section headers, emerald toggles, gold gradient selected targets, Arabic blessing + Ummah footer
