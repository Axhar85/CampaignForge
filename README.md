# CampaignForge

CampaignForge is a mobile-first landing page and telecom subscription campaign builder built with React, TypeScript, Next.js and API routes. It allows teams to create, preview, manage and monitor high-converting digital campaigns with reusable components, API-driven workflows and performance-focused frontend architecture.

## Why this project exists

This project is designed as a production-style portfolio app for frontend and full-stack roles. It connects landing page development, telecom subscription flows, reusable React architecture, responsive design, mock APIs, analytics, validation, testing and performance thinking in one coherent product.

## Features

- Campaign dashboard with visits, conversion rate, subscriptions and Lighthouse-style performance score.
- Campaign list with status, operator, country, conversion and performance indicators.
- Landing page editor with React Hook Form and Zod validation.
- Mobile and desktop preview modes.
- Theme, language, image, CTA and pricing controls.
- Telecom subscription flow simulation: phone number, PIN, success and operator error states.
- Mock API routes for campaigns, analytics, sending PIN and verifying PIN.
- Unit test coverage for subscription outcome logic.
- Playwright smoke test for the main builder flow.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Zustand
- React Hook Form
- Zod
- Vitest
- Playwright

## Mock API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/campaigns` | List campaigns |
| POST | `/api/campaigns` | Create campaign draft |
| PUT | `/api/campaigns/:id` | Update campaign |
| POST | `/api/send-pin` | Simulate operator PIN delivery |
| POST | `/api/verify-pin` | Simulate PIN verification |
| GET | `/api/analytics` | Return campaign analytics |

## Subscription Flow Statuses

- Success
- Already subscribed
- Incorrect PIN
- Insufficient funds
- User blocked
- Timeout

Use PIN `1234` for successful validation. The last digit of the phone number drives the mock operator outcome, which makes demos predictable.

## Getting Started

```bash
npm.cmd install
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Testing

```bash
npm.cmd run test
npm.cmd run e2e
```

## Performance Improvements

- Mobile-first layout and responsive preview shell.
- Next.js image optimization for campaign banners.
- Small local state surface with Zustand.
- Form validation runs client-side before publish actions.
- Componentized UI keeps repeated campaign and analytics elements reusable.
- Clear path to add Lighthouse reports and Core Web Vitals tracking.

## Future Improvements

- Persist campaigns in PostgreSQL or MongoDB.
- Add authentication and role-based access.
- Add template library and duplicate campaign action.
- Add real chart components for analytics.
- Add Dockerfile and CI workflow.
- Deploy live demo to Vercel or AWS.
