# Lab Dreamer 2.0

<p align="center">
  <img src="public/lab-dreamer-mark.svg" alt="Lab Dreamer Logo" width="140">
</p>

**Dream it. Build it. Experiment with it.**

Lab Dreamer is an interactive virtual science laboratory for exploring scientific ideas through simulations, guided experiments, and measurable results across Physics, Chemistry, and Biology.

This app was generated with [Lovable](https://labdreamer.vercel.app) and developed with [Manus](https://manus.im).

**Live application:** https://lab-dreamer.lovable.app

## Current simulations

The current release includes these interactive labs:

### Physics

- Pendulum Lab
- Projectile Motion Lab
- Double Pendulum Lab
- Wave Lab
- Spring Lab

### Chemistry

- Molecular Builder
- Reaction Lab

### Biology

- Cell Explorer

The Simulation Hub is the in-app directory for these labs. The existing authentication flow protects the interactive lab routes.

## Other features

- Simulation Hub for discovering interactive labs
- Guided Lab for structured experimentation
- Free Mode for independent exploration
- Infinite Mode for scientific combinations
- Experiment library and templates
- Saved experiments and user accounts
- Roadmap, Terms of Service, and Privacy Policy pages

Virtual simulations are educational tools and do not replace real-world laboratory safety procedures or supervision.

## Built with

- React
- TypeScript
- Vite
- Tailwind CSS
- Supabase

## Run locally

### Prerequisites

- Node.js
- npm
- Supabase browser-safe environment values

[Install Node.js with nvm](https://github.com/nvm-sh/nvm#installing-and-updating) if it is not already installed.

### 1. Clone the repository

```bash
git clone https://github.com/Abubakar2k13/lab-dreamer-2.0.git
cd lab-dreamer-2.0
```

### 2. Configure local environment variables

Create a local environment file from the safe template:

```bash
cp .env.example .env
```

Open `.env` and set the browser-safe Supabase values for this project:

- `VITE_SUPABASE_PROJECT_ID`
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

Do not add service-role keys, database passwords, private API keys, or other server credentials to `.env`. The file is ignored by Git and must never be committed.

### 3. Install dependencies

```bash
npm ci
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

### 5. Create and preview a production build

```bash
npm run build
npm run preview
```

The preview command prints the local URL for the production build.

### Optional checks

```bash
npm run lint
npx tsc --noEmit
```

See [`SECURITY.md`](./SECURITY.md) for secret-handling and public-release guidance.
