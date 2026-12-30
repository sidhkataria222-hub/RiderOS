# RiderOS
RIDEROS is an earnings and safety app for India's delivery riders and drivers. It's designed to show what you really make after expenses, track your shifts, keep SOS within reach and organise complaints in one place. Built for budget phones and busy days on the road, in Hindi and English. Work Smarter. Earn Better. Ride Safer.
# RIDEROS

**Work Smarter. Earn Better. Ride Safer.**

## About
Delivery riders often work across several platforms, while fuel,
maintenance and waiting time reduce what they really earn. RIDEROS
aims to bring earnings, safety, complaints and savings into one
simple app for India's gig workforce.

## Features
**Available now**
- Sign-up, login and logout
- Secure session refresh
- Rider profile and app shell
- Call 112 link

**Planned**
- Earnings, expenses and work sessions
- SOS and emergency contacts
- Complaint tracking
- Savings goals and budgets
- Rider map
- AI assistant

## Tech Stack
React, TypeScript, Vite, Tailwind CSS, Node.js, Express, MongoDB

## Project Structure
```
rideros/
├── client/        # React frontend
├── server/
│   ├── src/       # API and database models
│   └── test/      # Authentication tests
├── package.json
└── README.md
```

## Getting Started
Requires Node.js 20.19+ (or 22.12+) and MongoDB.

```bash
npm install
cp server/.env.example server/.env   # set a long random JWT_SECRET
npm run dev:server                   # terminal 1
npm run dev:client                   # terminal 2
```
Open http://localhost:5173

## Status
Phase 1. In development, not ready for real riders.
