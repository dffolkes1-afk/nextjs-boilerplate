# DCF Sandbox — integration handoff
This branch adds a web shell only. The existing Android download branch and original phone workspace are untouched.

## Layout contract
Keep DCF Sandbox as the product name, compact single-line header, left navigation menu, dark neutral background, one restrained glow, thin borders. GitHub and other providers belong only under Connections. No horizontal page scrolling at 320–430 CSS px. On desktop the menu becomes a sidebar. Retain the founder's existing Vault, PIN/pairing, local edge service, Captain and engine data. Do not replace them with mocks.

## Claude integration
Import the real workspace source from the phone/Claude development environment into a reviewed branch. Identify actual source modules and game registry before moving files. Wire Projects, Engines, Vault and Connections to their real authorized APIs; remove empty-state copy only after verified integration. No credentials in browser code or commits. Keep original data intact. Use actual metrics, not sample counts.

## Game Center
Current web entries are development routes inferred from files already in this repository; they are not certified working games. Inventory every existing original game and its engine/assets first. Fix canonical routing, responsive controls and safe return-to-workspace behavior, loading and pause/resume, save state, sound and errors. Test each game on mobile and desktop (start/play/pause/resume/restart/exit), check asset loads and console/network errors, test persistence and performance, and record actual results and source commit. No game may be marked ready before passing. Preserve existing game mechanics and assets; no generic replacement games.

## Release gate
Build and lint; verify 320, 360, 390, 430, 768 and 1280 px layouts; verify menu access and absence of horizontal overflow; test authorized integrations and each game; use a protected preview first. Do not promote to production or modify existing private access rules without founder approval.
