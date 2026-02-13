# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16.1.6 application using React 19, TypeScript, and Tailwind CSS 4. The project uses the Next.js App Router architecture.

## Development Commands

```bash
# Start development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## Architecture

### App Router Structure

This project uses the Next.js App Router with the following layout:

- `app/` - Application routes and pages
  - `page.tsx` - Home page component
  - `layout.tsx` - Root layout with Geist fonts
  - `globals.css` - Global Tailwind CSS styles
  - `favicon.ico` - Site favicon

### Styling

- **Tailwind CSS 4** with PostCSS for styling
- Tailwind configuration uses the `@tailwindcss/postcss` plugin
- Uses Geist Sans and Geist Mono fonts via `next/font/google`
- Dark mode support is configured using Tailwind's `dark:` variant

### TypeScript Configuration

- Path aliases: `@/*` maps to the root directory
- Strict mode enabled
- JSX mode: `react-jsx` (not `preserve`)
- Target: ES2017

### ESLint Configuration

The project uses ESLint flat config format with:
- `eslint-config-next/core-web-vitals`
- `eslint-config-next/typescript`

Ignores: `.next/`, `out/`, `build/`, `next-env.d.ts`
