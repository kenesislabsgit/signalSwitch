# SwitchSignal

> **Revenue Switch Intelligence**
> Catch stack migrations while they are still winnable.

SwitchSignal is a blazing-fast, B2B SaaS command center MVP built to track intent data and tech stack migration signals in real-time. It features a premium "Intelligent Simplicity" design architecture modeled after top-tier, productivity-focused applications.

## Design Architecture

The UI is built with a proprietary **Intelligent Simplicity** design system:
- **Global Layout:** Operates like a native desktop application with fixed, 100dvh viewport locking and independent flex-box scrolling panes (avoiding "browser double-scrolling").
- **Visual Physics:** High-fidelity tactile interactions including multi-layered soft drop shadows, continuous `meshDrift` animated ambient backgrounds, and active global cursor tracking via `<CursorGlow />`.
- **Typography:** Uses a dual-font premium strategy with **Newsreader** (serif) for high-end editorial display contrast and **Inter** (sans-serif) for dense data table legibility. 
- **Iconography:** Employs pixel-perfect, 2-stroke SVGs via `lucide-react` to ensure a sophisticated visual hierarchy without visually overwhelming the user.

## Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (with highly customized utility variables)
- **Testing:** Playwright (E2E) & Vitest

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `src/app`: Primary Next.js App Router endpoints (e.g. Inbox, Playbook, Connect).
- `src/components`: UI layout elements, including standard buttons, `PremiumCard` physics layers, and `SlackPreview` integrations.
- `src/lib/mock`: Data simulation payload routing.
- `src/app/globals.css`: The central command hub for the design system tokens, keyframes, and component-specific hover mechanics.
