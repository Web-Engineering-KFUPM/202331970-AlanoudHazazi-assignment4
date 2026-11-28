# Technical Documentation — Personal Portfolio Web Application

## 1. Overview

The personal portfolio is a client-side web application that presents Alanoud Hazazi's profile, featured projects, and public GitHub repositories. It uses HTML, CSS, and JavaScript without a front-end framework. Visitors can search and filter projects, inspect case studies, switch themes, and try a demonstration contact form.

## 2. Architecture and File Structure

- `index.html`: Page structure, navigation, featured project cards, case-study modal, GitHub section, contact form, and footer.
- `css/styles.css`: Page layout, responsive styles, dark theme, form feedback, and modal styling.
- `js/script.js`: Event handling, project filtering and sorting, GitHub API requests, theme persistence, form validation, timer, and case-study modal logic.
- `assets/images/profile.jpg`: Profile image referenced by the page.
- `docs/`: Project documentation and AI usage report.
- `presentation/`: Presentation slides (slides.pdf) and recorded demo video (demo-video.mp4).

The browser loads the HTML and CSS, then runs JavaScript to update the page in response to user actions and API results. There is no application backend in the supplied portfolio code.

## 3. Featured Projects: Search, Filter, and Sort

Each featured project is an HTML `article` with `data-category`, `data-date`, and `data-project-id` attributes. The JavaScript reads these attributes to control project display:

1. Search compares the lowercased search input with the project title and description.
2. Category filtering compares the selected category with `data-category`.
3. Sorting compares `data-date` values in `YYYY-MM` format for newest-first or oldest-first order.
4. Matching cards remain visible; other cards are hidden. An empty-state message appears when there are no matches.

Search, category, and sorting controls update the display when their values change. Filtering applies to the featured projects grid, not the separate GitHub repository grid.

## 4. Project Case-Study Modal

Featured project cards include a `data-project-id` that maps to an entry in the JavaScript `projectDetailsData` object. Each entry provides a category, title, problem, solution, technology list, and GitHub URL.

When a card is clicked, the script retrieves the matching entry, inserts its text into the modal, creates technology tags, and displays the overlay. The modal can be closed using the close button, by clicking the overlay outside the content, or by pressing Escape. The script hides page overflow while the modal is open and restores it on close.

The modal uses `role="dialog"`, `aria-modal="true"`, and `aria-labelledby` to identify its purpose and title. Project text and technology tags are inserted with `textContent`. GitHub URLs should point to the intended project or be described accurately if they lead to the profile instead. **When opened, the script saves the previously focused element, moves focus to the close button, traps `Tab` and `Shift+Tab` navigation within the modal, and restores focus to the triggering element when closed.**

## 5. GitHub REST API

The application requests up to six public repositories for `pewvv`:

```text
https://api.github.com/users/pewvv/repos?sort=updated&per_page=6
```

The request uses `fetch()` and `async`/`await`. The script checks `response.ok`, parses the JSON response, and displays a card for each repository with its name, description, language, star count, and GitHub link. Fallback text is used when a description or language is unavailable.

Repository elements are created with `document.createElement()`, and API text is assigned using `textContent` to reduce the risk of interpreting external text as HTML. Links open in a new tab with `rel="noopener noreferrer"`. If the request fails, a user-facing error is shown; if the response contains no repositories, an empty-state message is displayed. An internet connection is required for live repository data, and GitHub API availability or rate limits can affect the request.

## 6. Theme Persistence

The theme button toggles the `dark-theme` class on the document body. The selected theme is stored in browser `localStorage` under the `theme` key. When the page loads, the saved value is read and dark mode is restored when applicable. CSS rules adjust the page background, cards, headings, form fields, and modal for dark mode.

## 7. Contact Form and Timer

The contact form uses client-side validation on submission. It checks for a non-empty name and message and validates the email format using a regular expression. Invalid fields receive an `invalid` class and associated inline error text. Valid input triggers a demonstration status message after a simulated delay, then resets the form.

**The form is a front-end demonstration; it does not transmit or deliver messages.**

The footer displays a session timer in `MM:SS` format. The supplied JavaScript increments a counter using `setInterval()`; browser throttling in background tabs can make this counter less accurate than actual elapsed time.

## 8. Responsive Design and Styling

The layout uses Flexbox and CSS Grid. The project grid uses `repeat(auto-fit, minmax(min(100%, 300px), 1fr))` to adapt column widths to available space. A media query at `max-width: 600px` stacks the navigation and adjusts the About section for smaller screens. The modal has a constrained width and height and allows its content to scroll when needed.

## 9. Running Locally

Clone the repository and enter its directory:

```bash
git clone https://github.com/pewvv/202331970-AlanoudHazazi-assignment4.git
cd 202331970-AlanoudHazazi-assignment4
```

Start a local server, for example:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in a browser. Alternatively, use the Live Server extension in VS Code. An internet connection is needed to load GitHub data.

## 10. Verification Checklist

Before submission, verify the final deployed version:

- Test search, category filtering, both sort orders, and the empty-state message.
- Open each case study and verify its content, project link, close button, outside click, and Escape behavior.
- Test keyboard access to the modal, including focus placement, Tab and Shift+Tab behavior, and focus restoration.
- Test theme persistence after a refresh and check text contrast in both themes.
- Test empty and invalid contact fields and confirm the demo message does not imply delivery.
- Test GitHub loading, links, and error handling, and check the browser console.
- Review the layout on narrow and wide screens and in browsers available to you.

## 11. Limitations and Future Improvements

- The contact form does not send messages; a backend or external form service would be needed for delivery.
- Repository display depends on the GitHub API and internet connectivity.
- Project case-study content is maintained in the JavaScript object and must be updated manually.
- Further improvements could include project-specific repository links, additional accessibility testing, and more detailed project screenshots.
