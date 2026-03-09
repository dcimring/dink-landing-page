# GEMINI.md - DINK Landing Page

## Project Overview
DINK is a high-performance landing page for a pickleball-focused platform. It is designed to showcase tournaments, players, and features of the sport, aimed at growing the pickleball community.

### Core Technologies
- **Framework:** Next.js 16.1.6 (App Router) with React 19.
- **Styling:** Tailwind CSS v4.2.0 (using `@tailwindcss/postcss`).
- **UI Components:** Shadcn UI (Radix UI primitives).
- **Icons:** Lucide React.
- **Form Handling:** React Hook Form with Zod validation.
- **Charts:** Recharts.
- **Animations:** Tailwind-based animations and `tw-animate-css`.
- **Fonts:** Space Grotesk (Primary/Sans) and Inter (Body).

## Project Structure
- `app/`: Next.js App Router directory containing pages, layouts, and global styles.
- `components/`: React components.
  - `ui/`: Reusable Shadcn UI components.
- `lib/`: Utility functions (e.g., `utils.ts` for Tailwind merging).
- `hooks/`: Custom React hooks (e.g., `use-mobile`, `use-toast`).
- `public/`: Static assets including images for hero sections, players, and tournaments.
- `styles/`: Additional style configurations.

## Building and Running
The project uses `pnpm` as the preferred package manager (based on `pnpm-lock.yaml`).

### Key Commands
- **Development:** `pnpm dev` - Starts the development server.
- **Build:** `pnpm build` - Creates an optimized production build.
- **Start:** `pnpm start` - Runs the built application.
- **Lint:** `pnpm lint` - Runs ESLint for code quality checks.

## Development Conventions
- **TypeScript:** The project is strictly typed with TypeScript.
- **Client Components:** Use the `"use client"` directive at the top of files that require interactivity or browser-only APIs (e.g., `components/hero.tsx`).
- **Responsive Design:** Mobile-first approach using Tailwind's responsive modifiers (`sm:`, `md:`, `lg:`).
- **Theme:** Uses `next-themes` for theme management, although it defaults to a dark/sporty aesthetic for the "DINK" brand.
- **Components:** Prefer composition and small, reusable components. UI components are located in `components/ui/` and should follow the Shadcn/Radix patterns.
- **Assets:** Images are stored in `public/images/`. Always use the Next.js `<Image />` component for optimization.

## Usage
This project is currently a static landing page. Future development may include dynamic tournament registrations, player profiles, and community features.
