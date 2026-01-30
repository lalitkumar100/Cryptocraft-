# cryptoCraft

Full-stack project with **Express** backend and **React (Vite)** frontend, Tailwind CSS, and shadcn/ui.

## Project structure

```
cryptoCraft/
├── backend/    # Express.js API
└── frontend/   # React + Vite + Tailwind + shadcn/ui
```

## Backend (Express)

```bash
cd backend
npm install   # if not done
npm run dev   # start with watch mode (port 5000)
# or
npm start     # start once
```

- Health check: `GET http://localhost:5000/api/health`

## Frontend (React + Vite)

```bash
cd frontend
npm install   # if not done
npm run dev   # start dev server (usually port 5173)
```

## Add shadcn components

From the `frontend` folder:

```bash
npx shadcn@latest add button
npx shadcn@latest add card
# etc.
```

See [shadcn/ui components](https://ui.shadcn.com/docs/components).
# Cryptocraft-
