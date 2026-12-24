# Roblox Login page brief

Source: https://www.roblox.com/Login
Local: `/Login` (root `/` redirects here)

## Route map

| Source | Local | Files |
| --- | --- | --- |
| https://www.roblox.com/Login | `/Login` | `src/app/Login/page.tsx`, `src/components/sites/roblox/*`, `public/sites/roblox/*` |

Out-of-scope destinations stay on roblox.com / create.roblox.com / help.roblox.com.

## Layout

- Dark theme. Body `#121215`, header `#191a1f`, card `#272930`, text `#f7f7f8`.
- Font: Builder Sans 300/400/500/600/700/800.
- Desktop header 40px fixed. Wordmark from 1141px up; R mark below 1141px. Two-row 74px header at max-width 991px.
- Header columns: nav `33.3333%` at ≥1200px, `41.6667%` at 992–1199px; search `25%` / `16.6667%`.
- Background: `/sites/roblox/images/login-background.jpg` cover + `radial-gradient(circle, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.75) 100%)`.
- Login card 362×521.8 desktop at y 294.1 (1920×1080); 354×489.6 at y 195.2 on 390×844. Padding 15px.
- Login stage 600px, card vertically centered. Footer `top: calc(100vh + 5px)` on desktop; static on mobile.
- Footer links: flex wrap, `space-between`, 6px item margins. Mobile items `min-width: 15%`. Bootstrap-style `::before`/`::after` on the link row.
- Language selector 261.5px desktop / 187px mobile. Copyright 10px desktop, 8px/12px mobile, centered on mobile.

## Type

- H1: 32px/800 desktop, 24px/800 mobile, line-height 1.4, padding 5px 0.
- Inputs: 16px/400, height 38px, radius 8px, fill `rgba(208,217,251,0.08)`, border `rgba(208,217,251,0.12)`.
- Buttons: 16px/500. Log In is outlined secondary. Alternate actions filled `rgba(208,217,251,0.12)`.
- Footer links 16px/500 desktop, 14px mobile. Signup prompt 16px desktop, 12px mobile.

## Interactions

- Empty Log In → `Username and password required` (10px/500 `#df281f`).
- Filled invalid Log In on source → `Incorrect username or password.`
- Email Me a One-Time Code → 540px dialog, Send Code disabled until email.
- Quick Sign-in → 400px dialog with QR + 6-character code.
- Other sign-in options → 400px dialog with Google and Apple.
- Search focus → overlay + “Try searching for” chips.
- Language selector opens a list.

## Assets

| Source | Local |
| --- | --- |
| https://images.rbxcdn.com/de4e698b86f73bc5.jpg | `public/sites/roblox/images/login-background.jpg` |
| Builder Sans woff2 from cdn.foundation.roblox.com | `public/sites/roblox/fonts/` |
| Header wordmark / R mark data SVGs | `public/sites/roblox/images/logo.svg`, `logo-r.svg` |
| Favicon | `public/sites/roblox/favicon.ico` |

## Clone constraints

This is a local UI recreation. The login form does not send, store, or log credentials. Quick Sign-in uses a decorative QR and a dummy code, not a live Roblox auth token. OTP Send Code does not send email.
