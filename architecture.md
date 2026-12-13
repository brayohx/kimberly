# Kimberly & Brian TV — Architecture & Design

## Product architecture
A static React/Vite experience uses local in-memory catalog data and browser media APIs. The home route owns browsing, player, download-center, and live-TV state so the demo is fully functional without a database or server. The runtime is declared as a static Webdev process on port 3000.

## Design movement
**Midnight editorial broadcast**: a dark music-TV control room with warm on-air accents, oversized type, soft glass surfaces, and a compact mobile-first rhythm.

## Core principles
- Make the next action obvious: play, download, or go live.
- Keep the screen quiet around the media: black-blue surfaces, one hot accent, one soft signal color.
- Treat state as visible broadcast telemetry: LIVE, quality, download status, data used.
- Feel premium but familiar on a phone; stretch into a wide broadcast console on desktop.

## Color philosophy
Near-black navy gives the site the feel of a late-night studio. A bright coral-red marks active/on-air states, while electric lilac and mint provide album-art energy without competing with the main CTA.

## Layout paradigm
A centered broadcast rail on desktop and a single-column stream on mobile. The header and player remain visually anchored, while the content area moves through tabs, a hero channel card, and staggered media rows rather than a rigid card grid.

## Signature elements
- A red ON AIR beacon with a live pulse and a rounded “signal” wordmark.
- Pill navigation and sharp micro-labels that resemble a broadcast console.
- A floating mini-player / download centre that keeps media state in view.

## Interaction philosophy
Every media card supports a clear primary play action and a quieter download action. Tabs filter the catalog immediately. The bottom player exposes transport controls and a progress range. TV controls are real buttons/selectors with stateful quality, PiP, fullscreen, and retry affordances.

## Animation
Use quick, low-distance transitions: card lift on hover, progress fill, live pulse, and a subtle hero glow. Avoid decorative motion that distracts from playback or reading.

## Typography system
Use Inter as the UI workhorse with a bold, condensed-feeling weight hierarchy: 11px uppercase telemetry, 15–18px media titles, 46px+ hero statement. Letter spacing on labels is generous; body copy is relaxed and high contrast.

## Brand essence
A warm, always-on music and live-TV corner for Kimberly and Brian’s audience. Personality: welcoming, energetic, intimate.

## Brand voice
Confident and conversational: “Good vibes, right on time.” “Pick a track, make it yours.”

## Wordmark & logo
A rounded signal mark built from a coral dot and two lilac arcs, paired with the compact “KIMBERLY & BRIAN” wordmark and “TV” badge.

## Signature brand color
Signal coral `#ff5e6c` — the ownable on-air color used for live state, primary actions, and the logo beacon.
