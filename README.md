Forescribe Login Interface (Frontend Assignment)

This project is a responsive and animated authentication interface built as part of a frontend assignment. The goal was to convert a Figma design into a real, production-ready UI using modern frontend tools while keeping the code clean, scalable, and easy to understand.

The interface focuses on a glassmorphism-style login modal layered over a dynamic background, with smooth animations and full responsiveness across devices.

Tech Stack

Next.js (App Router) – Framework for building the UI

TypeScript – Type safety and better developer experience

Tailwind CSS – Utility-first styling for rapid and consistent UI

Framer Motion – Smooth animations and transitions

Next/Image – Optimized image handling

Features

Responsive login modal (mobile, tablet, desktop)

Glassmorphism UI with backdrop blur

Purple glow background effect behind the modal

Authentication buttons with Google and Microsoft icons

Clean component-based structure

Smooth entry animation for the modal

Accessible and semantic HTML structure

Project Structure
app/
 ├─ layout.tsx        # Root layout
 ├─ page.tsx          # Main page rendering background + modal

components/
 ├─ LoginModal.tsx    # Main authentication modal
 ├─ CardGrid.tsx      # Background card grid (visual layer)
 ├─ ProviderButton.tsx# Reusable auth button component

public/
 ├─ users/
 │   └─ logo.png      # App logo
 ├─ google.svg        # Google icon
 ├─ microsoft.svg     # Microsoft icon

Components Overview
LoginModal.tsx

This is the core component of the project.
It renders:

The top-left brand logo and name

A centered login modal with glass blur

A purple glow background layered behind the modal

Authentication buttons

Terms and privacy text

Framer Motion is used to animate the modal on load.

ProviderButton.tsx

A reusable button component used for authentication providers.

Supports icons (Google / Microsoft)

Has primary and secondary variants

Keeps button styling consistent across the app

CardGrid.tsx

This component is used to render the background card layout behind the login modal.

Responsive grid layout

Staggered card positions for visual depth

Used only as a background layer, not interactive

Responsiveness

The UI is fully responsive:

Mobile: modal scales nicely and stays centered

Tablet: layout adapts without breaking spacing

Desktop: glow, modal, and background layers stay balanced

Tailwind breakpoints were used instead of custom media queries for simplicity and maintainability.

Animations

Modal entry animation using Framer Motion (fade + scale)

Hover effects on buttons

Soft glow effect using blur utilities

The animation style is subtle and inspired by modern SaaS interfaces.

How to Run Locally
npm install
npm run dev


Open http://localhost:3000 in your browser.
