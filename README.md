# Gatherwise MVP

Gatherwise is a premium MVP web app for an AI-assisted event-led growth platform. It helps teams move through seven distinct phases:

1. Event Creation
2. Event Strategy
3. Event Design
4. Operations
5. Guest Management
6. Stakeholder Updates
7. Event Wrap

The app is intentionally structured to feel like a calm planning companion rather than a generic SaaS dashboard.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Local seeded JSON data
- Mocked AI-ready recommendation patterns

## Features

- Editorial landing page
- Seven-phase workspace
- Multi-step proposal builder
- Distinct strategy and design stages
- Kanban-style operations workflow
- Guest management with CSV import
- Stakeholder update generator
- Event wrap dashboard with Luma-style CSV import
- Printable HTML exports for every stage
- Seeded sample data for two events

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

This repo is ready to deploy on Vercel.

### 1. Push the project to GitHub

```bash
git init
git add .
git commit -m "Initial Gatherwise MVP"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

If this repository already exists remotely, just commit and push your current branch.

### 2. Import into Vercel

1. Go to [https://vercel.com/new](https://vercel.com/new)
2. Import the GitHub repository
3. Keep the detected framework as `Next.js`
4. Leave the default build settings in place
5. Add any environment variables from [.env.example](/Users/amira/Documents/Playground%206/.env.example) if needed
6. Click `Deploy`

### 3. Share the live URL

After deploy, Vercel will give you a public URL like:

`https://your-project-name.vercel.app`

You can send that link directly to anyone.

### 4. Optional custom domain

In the Vercel project:

1. Open `Settings`
2. Go to `Domains`
3. Add your custom domain
4. Follow the DNS instructions Vercel provides

## Deployment notes

- Vercel will use Node 18+ based on the `engines` field in [package.json](/Users/amira/Documents/Playground%206/package.json)
- Current app data is seeded/in-memory for demo purposes
- This is great for a shareable prototype, but changes made in the UI are not persisted to a real database yet

## Seeded content

- Two sample events are included in [`/Users/amira/Documents/Playground 6/lib/mock-data.ts`](/Users/amira/Documents/Playground%206/lib/mock-data.ts)
- Sample Luma CSV is included in [`/Users/amira/Documents/Playground 6/public/sample-luma.csv`](/Users/amira/Documents/Playground%206/public/sample-luma.csv)

## Export system

Each stage includes an export button that downloads a printable HTML document:

- Event Brief / Proposal
- Event Strategy Document
- Creative Direction / Event Design Document
- Execution Plan / Run of Show
- Guest Management Summary
- Stakeholder Communication Pack
- Post-Event Report

## Notes

- OpenAI is mocked by default, but the structure is ready for future API wiring.
- Data is kept local in memory for MVP speed and simplicity.
