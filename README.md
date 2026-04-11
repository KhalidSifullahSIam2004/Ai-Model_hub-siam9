# React + Vite
# AI Model Hub

Explore, compare, and subscribe to frontier AI models through a clean, responsive, and modern product experience.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-purple?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![DaisyUI](https://img.shields.io/badge/DaisyUI-5-ff69b4)

## Overview

AI Model Hub is a modern responsive AI subscription platform built as a frontend project using React, Vite, Tailwind CSS, and DaisyUI. The project focuses on delivering a user-friendly interface where users can browse popular AI models, add subscriptions to a cart, review pricing, and complete a simple checkout flow.

This project reflects an effort to build reusable React components, keep the UI clean and organized, and create a polished frontend experience that feels modern, practical, and easy to use.

## Key Features

- Responsive landing page with a modern AI-themed hero section
- Reusable React component structure for maintainable frontend development
- AI model showcase powered by local JSON data
- Add-to-cart and remove-from-cart interaction
- Dynamic cart count shown in the tab navigation
- Total subscription price calculation in the cart view
- Duplicate subscription prevention for already selected models
- Proceed-to-checkout interaction with toast feedback
- Mobile-friendly navbar with collapsible menu
- User-focused interface with strong visual hierarchy and responsive layout

## Tech Stack

| Category | Technologies |
| --- | --- |
| Frontend | React 19, Vite |
| Styling | Tailwind CSS 4, DaisyUI |
| UI Enhancements | React Toastify |
| Data Handling | Local JSON, Fetch API, React Suspense |
| Development Tools | ESLint, npm |
| Design Approach | Responsive Design, Component-Based UI, Clean Code |

## Live Demo

Live Site: https://ai-model-hub-purchase-shop-siam9.netlify.app/

Repository: https://github.com/Khalid-Sifullah-Siam/Ai-Model-Hub-siam9

## Installation & Setup

Follow these steps to run the project locally on your machine:

1. Clone the repository

```bash
git clone https://github.com/Khalid-Sifullah-Siam/Ai-Model-Hub-siam9.git
```

2. Move into the project folder

```bash
cd Ai-Model-Hub-siam9
```

3. Install dependencies

```bash
npm install
```

4. Start the development server

```bash
npm run dev
```

5. Open the local server URL shown in the terminal, usually:

```bash
http://localhost:5173
```

## How to Use

1. Open the homepage and explore the hero section.
2. Browse the available AI models in the models tab.
3. Click `Subscribe Now` on any model card to add it to the cart.
4. Switch to the cart tab to review selected subscriptions.
5. Check the total monthly subscription cost.
6. Remove items if needed or proceed to checkout.
7. Use the site on desktop or mobile for the full responsive experience.

## Project Structure

```text
public/
- favicon.svg
- icons.svg
- logo.png
- models.json

src/
- Components/
  - Banner/
  - Card/
  - Carts/
  - Footer/
  - Models/
  - Navbar/
- assets/
- App.jsx
- App.css
- index.css
- main.jsx
```

## What I Learned

- How to build a responsive single-page AI product interface using reusable React components
- How to manage UI state such as cart items, tab switching, and total pricing in React
- How to separate product content from the UI using a local JSON-based model source
- How to improve user experience with toast feedback and a simple checkout flow
- How Tailwind CSS and DaisyUI can speed up development while keeping the design polished and consistent

## Author

Khalid Sifullah Siam

GitHub: [@Khalid-Sifullah-Siam](https://github.com/Khalid-Sifullah-Siam)

## Final Note

This project was built from a junior developer perspective with a strong focus on modern UI design, reusable component structure, responsive layout, and clean frontend practices. The goal was not only to make the interface visually appealing, but also to keep the code readable, organized, and easy to extend for future improvements.
