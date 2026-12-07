# Lab Dreamer

Lab Dreamer is an interactive science workspace for designing experiments, exploring ideas, and learning from measurable results.

## Current release

The current public release includes the Lab Dreamer workspace and the **Pendulum Lab**, an interactive ideal-pendulum simulation with adjustable length, initial angle, gravity, live motion, measurements, and a motion graph.

Additional physics, chemistry, and biology simulations are planned. They are not advertised as available in this release until their public routes and experiences are ready.

**Live app:** https://lab-dreamer.lovable.app

## Development

You need Node.js and npm. [Install Node.js with nvm](https://github.com/nvm-sh/nvm#installing-and-updating) if they are not already installed.

### 1. Clone the repository

```sh
git clone https://github.com/Abubakar2k13/lab-dreamer-2.0.git
cd lab-dreamer-2.0
```

### 2. Configure local environment variables

Create a local environment file from the safe template:

```sh
cp .env.example .env
```

Open `.env` and set the browser-safe Supabase values for the project. Do not add service-role keys, database passwords, private API keys, or other server credentials to this file. The `.env` file is ignored by Git and must never be committed.

### 3. Install dependencies

```sh
npm ci
```

### 4. Start the development server

```sh
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

### 5. Create and preview a production build

```sh
npm run build
npm run preview
```

The preview command prints the local URL for the production build.

### Optional checks

```sh
npm run lint
npx tsc --noEmit
```

## Project notes

- The frontend uses React, TypeScript, Vite, Tailwind CSS, and Supabase.
- Authentication and persisted data use the existing Supabase integration.
- Keep `.env.example` updated with placeholders only.
- See [`SECURITY.md`](./SECURITY.md) for public-release and secret-handling guidance.
