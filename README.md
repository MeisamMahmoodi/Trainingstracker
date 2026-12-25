# Trainingstracker

A small React app for my weekly training times that tells me when I need to leave.
I built it to learn React step by step, and because I take public transport to training in Munich and kept leaving too late.

**Live:** https://trainingstracker-xi.vercel.app

![Home screen](docs/home.png)

## Features

- Add, edit and delete training times (weekday and time)
- Shows today's weekday as the next training day
- Settings page for start address, gym address and buffer time
- **Route laden:** looks up both addresses, gets the next real public transport connection and shows the departure time
- **"Los in X Min":** departure time minus now minus buffer, or **"Fahrt verpasst"** if it is too late
- Loading state while the data is fetched
- Trainings and settings are saved in the browser (localStorage), so they stay after a reload

![Settings](docs/settings.png)

## How the route works

1. The start and gym address from the settings are sent to the [Transitous](https://transitous.org) geocoding API, which returns their coordinates.
2. With both coordinates, the Transitous routing API returns the next connection (walking, bus, U-Bahn, S-Bahn).
3. The app takes the departure time of the first connection and calculates when I have to leave.

Transitous is a free, open public transport API and works directly from the browser, no API key needed.

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- Context API
- Tailwind CSS
- Transitous API (`fetch`)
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
- How to write my own hook (`useLocalStorage`) with `useEffect`, and make it generic (`<T>`) so it works for lists, text and numbers
- How to use `useRef` to move the focus back into an input
- How to switch a project from JavaScript to TypeScript
- How to build several pages with React Router and share values between them with Context
- How to fetch data from an API with `fetch`, `async` and `await`, and read nested JSON
- How to put variables into a URL with template strings
- How to calculate with dates (`getTime()`, `Date.now()`) and format a time with `toLocaleTimeString`
- How to show things only when they exist (`&&`) and switch text with `? :`
- How to style a React app with Tailwind CSS

## Next Steps

- Show an error message if there is no connection or an address is not found
- Calculate the departure for the actual training time instead of "now"
- Show the full route (walk, bus 62, S7, ...)
- A travel diary to track delays
- Better design for mobile and some tests with Vitest
