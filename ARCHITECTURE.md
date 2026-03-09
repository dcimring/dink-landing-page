# Architecture Documentation - DINK Landing Page

## Introduction
The DINK landing page is a modern, responsive web application built with the Next.js App Router. It is designed for high performance, accessibility, and visual impact, serving as the digital storefront for the "DINK" pickleball brand.

## High-Level Architecture
The application follows a standard Next.js App Router architecture, emphasizing React Server Components (RSC) for initial page loads and Client Components for interactivity.

### Component Layering
1.  **Layouts (`app/layout.tsx`):** Defines the global shell, including fonts, SEO metadata, and providers (e.g., Vercel Analytics).
2.  **Pages (`app/page.tsx`):** Composes high-level sections into a single-page landing experience.
3.  **Feature Components (`components/*.tsx`):** Large-scale sections like `Hero`, `Tournaments`, and `Players`. These encapsulate the layout and logic for specific parts of the page.
4.  **UI Components (`components/ui/*.tsx`):** Atomic components from Shadcn UI (buttons, inputs, cards) that provide a consistent design system.

## Data & State Management
- **Stateless Landing Page:** Currently, the application is primarily stateless and serves static content.
- **Client State:** Interactivity (like mobile navigation or carousels) is managed using React's `useState` and `useEffect` within client components (`"use client"`).
- **Form Handling:** Uses `react-hook-form` and `zod` for any user input (e.g., CTA forms or contact sections).

## Styling & Design System
- **Tailwind CSS v4:** Utilizes the latest Tailwind version for styling. Configuration is integrated via PostCSS.
- **Design Tokens:** Theme variables (colors, spacing, fonts) are defined in `app/globals.css` using CSS variables, allowing for consistent branding and potential theme switching.
- **Typography:**
  - `Space Grotesk`: Used for headings and branding to provide a modern, technical feel.
  - `Inter`: Used for body copy to ensure high readability.

## Assets & Optimization
- **Images:** All images are optimized using the `next/image` component, which handles lazy loading, responsive sizing, and format conversion.
- **Performance:** Vercel Analytics is integrated to monitor real-user performance metrics.

## Component Registry (Shadcn UI)
The project uses `components.json` to manage the Shadcn UI configuration, ensuring that new components added to `components/ui` follow the "new-york" style and integrate seamlessly with the project's Tailwind setup.
