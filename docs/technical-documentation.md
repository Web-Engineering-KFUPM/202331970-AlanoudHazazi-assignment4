# Technical Documentation – Personal Portfolio (Assignment 3)

## 1. Architecture Overview
The application follows a clean separation of concerns using vanilla web technologies:
- **`index.html`**: Semantic HTML5 structure with custom `data-*` attributes (`data-category`, `data-date`) for dynamic project filtering and sorting, plus dedicated containers for asynchronous GitHub API content.
- **`css/styles.css`**: Responsive layout using CSS Grid and Flexbox, smooth transitions, form validation states, and CSS variable-free class overrides for Dark/Light mode (`body.dark-theme`).
- **`js/script.js`**: Modular, event-driven JavaScript handling state persistence, multi-condition filtering/sorting, asynchronous API fetching, real-time form validation, and session timing.

---

## 2. External API Integration (`GitHub REST API`)
### Endpoint & Data Flow
The portfolio dynamically fetches public repositories for user `pewvv` using the GitHub REST API:
`https://api.github.com/users/pewvv/repos?sort=updated&per_page=6`

### Implementation Details
- **Asynchronous Execution**: Implemented via `async/await` inside `fetchGitHubRepos()` upon `DOMContentLoaded` so page rendering is never blocked.
- **Dynamic DOM Rendering**: For each repository returned, a `.project-card` element is created displaying the repository name, description (with fallback text if null), primary programming language, star count, and external link (`rel="noopener noreferrer"`).
- **Error Handling**: Wrapped in a `try...catch` block that checks `response.ok`. If the network fails or GitHub rate-limits the request, a user-friendly error message replaces the loading indicator without breaking the rest of the page.

---

## 3. Complex Application Logic
### Multi-Criteria Project Filtering & Sorting (`filterAndSortProjects`)
Instead of single-condition keyword search, the project grid evaluates three conditions simultaneously:
1. **Sorting**: Converts `.project-card` elements into an array (`Array.from`) and sorts them chronologically using `data-date` (`YYYY-MM`) via `localeCompare()` for either **Newest First** or **Oldest First**.
2. **Keyword Matching**: Checks whether the user's search query appears in either the project title (`<h3>`) or description (`<p>`).
3. **Category Filtering**: Compares the card's `data-category` attribute (`web`, `java`, `ai`) against the selected dropdown option (`#category-filter`).
4. **Empty State Handling**: Tracks `visibleCount` and toggles `#no-projects-message` when zero projects match the combined criteria.

### Contact Form Validation & Session Timer
- **Validation**: Validates non-empty name/message fields and tests email structure against a regular expression (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`), displaying field-level error messages and simulated async submission feedback.
- **Session Timer**: Uses `setInterval` (1000ms) to track elapsed seconds on the page and formats output as `MM:SS` using `.padStart(2, '0')`.

---

## 4. State Management & Performance
- **Theme Persistence**: User theme preference (`dark` or `light`) is saved to `localStorage` on toggle and restored immediately on page load.
- **Code & CSS Optimization**: Removed duplicate CSS rule blocks (`.form-group textarea` and `.project-card img`), fixed selector specificity for dark-mode headings, and avoided external heavy frameworks to ensure fast load times.