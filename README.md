# Trainingstracker

A small React app to keep track of my weekly training times.
I built it to learn React step by step, and because I want to plan when I need to leave for training.

**Live:** https://trainingstracker-xi.vercel.app

## Features

- Add a training (weekday and time)
- Edit a training
- Delete a training
- Data is saved in the browser (localStorage), so it stays after a reload
- After adding a training, the cursor jumps back into the time field

## Tech Stack

- React
- TypeScript
- Vite
- localStorage
- Vercel (deployment)

## Getting Started

```
npm install
npm run dev
```

## What I Learned

- How `useState` works, and that I should not change an array directly, but create a new one with `filter`, `map` or the spread operator
- When editing, I only store the `id` of the training, not a copy of it
- How to write my own hook (`useLocalStorage`) with `useEffect`
- How to use `useRef` to move the focus back into an input
- How to switch a project from JavaScript to TypeScript

## Next Steps

- Settings page for start address, gym and buffer time (React Router, Context)
- Show the next training
- Calculate when I need to leave, later with real travel times from an API
- A travel diary to track delays
- Better design for mobile and some tests with Vitest
