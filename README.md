# goit-react-hw-02

Turkish version: [README.tr.md](./README.tr.md)

## Project Overview

This project was prepared for the second React module homework of GoIT. It is a small feedback widget built with React and Vite for the fictional Sip Happens Cafe.

The application allows users to leave `good`, `neutral`, or `bad` feedback, see updated statistics instantly, reset the results, and keep the feedback data after a page refresh by using local storage.

## Features

- React component-based structure
- Feedback state stored in the root `App` component
- Dynamic updates with button interactions
- Conditional rendering for statistics and empty state
- Reset button shown only when feedback exists
- Positive feedback percentage calculation
- Local storage persistence
- CSS Modules for scoped component styling

## Technologies Used

- React
- Vite
- JavaScript (ES6+)
- CSS Modules
- modern-normalize
- ESLint

## Project Structure

```text
src/
  components/
    App/
    Description/
    Options/
    Feedback/
    Notification/
  assets/
  index.css
  main.jsx
```

## Components

### `Description`

Displays the cafe name and the short instruction text shown at the top of the page.

### `Options`

Contains the feedback buttons for `good`, `neutral`, and `bad`. It also displays the `Reset` button when at least one feedback entry exists.

### `Feedback`

Shows the collected statistics:

- good
- neutral
- bad
- total feedback
- positive feedback percentage

### `Notification`

Displays a fallback message when no feedback has been submitted yet.

## What Was Practiced

This homework was useful for practicing several core React concepts:

- creating reusable functional components
- lifting state up to the `App` component
- passing data and handlers through props
- updating object-based state
- conditional rendering
- calculating derived values from state
- using `useEffect` with `localStorage`
- organizing styles with CSS Modules

## Local Persistence

Feedback data is stored in `localStorage`, so the current statistics remain available after refreshing the page. If there is no saved data, the app starts with zero values.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Submission Checklist

- Vite project created
- React components separated by responsibility
- Feedback state stored as an object
- `updateFeedback(feedbackType)` logic implemented
- Conditional rendering used for `Feedback` and `Notification`
- Reset button implemented
- Total and positive feedback values calculated
- Data persisted with `localStorage`
- CSS Modules used for styling

## Author

Prepared as a homework submission for the GoIT React module.
