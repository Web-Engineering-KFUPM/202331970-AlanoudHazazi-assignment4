# Personal Portfolio Web Application – Assignment 3

## Project Description
An interactive, responsive personal portfolio web application built with vanilla HTML5, CSS3, and JavaScript. Building upon Assignments 1 and 2, this version integrates live data from the GitHub REST API, multi-criteria project filtering and chronological sorting, persistent theme state management, form validation, and a live session timer.

## Key Features
- **GitHub REST API Integration:** Dynamically fetches and displays the latest public repositories for `@pewvv` with language tags, star counts, direct links, and graceful error handling.
- **Multi-Criteria Filtering & Sorting:** Combines real-time keyword search, category filtering (`All`, `Web Development`, `Java`, `AI & Data`), and chronological sorting (`Newest First` / `Oldest First`).
- **State Management (`localStorage`):** Persists user preference for Dark/Light mode across page reloads.
- **Interactive Form Validation & Session Timer:** Validates contact inputs with inline error feedback and tracks visitor time spent on the portfolio (`MM:SS`).

## Directory Structure
```text
202331970-AlanoudHazazi-assignment3/
├── README.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── images/
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
└── .gitign