# Notes App (Minimalist Edition)

A professional, distraction-free notes application built with Next.js and Tailwind CSS.

## Design Philosophy

This project uses a "Clean Pro" aesthetic, inspired by modern developer tools like Linear and Vercel.

### Key Design Features

- **Zinc Color Palette**: A neutral gray scale (`zinc-50` to `zinc-950`) that is easy on the eyes and provides excellent contrast.
- **Subtle Interactions**: No flashy animations. Just clean borders, gentle styling, and functional hover states.
- **Glassmorphism (Refined)**: Used sparingly on the navigation bar (`backdrop-blur-md`) to maintain context without visual noise.
- **Typography-First**: Uses "Inter" font with a clear hierarchy. Headings are bold and dark; body text is readable gray.
- **Dashboard Layout**: A responsive grid that scales from 1 column (mobile) to 4 columns (large screens).

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS (v3/v4 hybrid compatible)
- **Database**: MongoDB (Mongoose)
- **Icons**: Minimal SVG icons

## Setup

1. `npm install`
2. Set up MongoDB (Local or Atlas)
3. `npm run dev`

## Responsive Behavior

- **Mobile**: Single column, comfortable touch targets.
- **Tablet**: Two columns.
- **Desktop**: Three to four columns for maximum information density.

built for professionals.
