\# Personal Portfolio Web Application – Assignment 4

A responsive, accessible, and interactive personal portfolio web application built with vanilla **HTML5**, **CSS3**, and **JavaScript (ES6+)**. Developed as the final capstone for the Web Engineering course, this application showcases academic and personal software projects, dynamically integrates live repository data from the GitHub REST API, and demonstrates clean front-end architecture without external frameworks.

🌐 **Live Demo:** [https://pewvv.github.io/202331970-AlanoudHazazi-assignment4/](https://pewvv.github.io/202331970-AlanoudHazazi-assignment4/)

---

## ✨ Key Features

- **Interactive Project Case-Study Modal:** Clicking any featured project opens an accessible modal displaying the problem statement, architectural solution, tech stack tags, and GitHub link—complete with keyboard focus trapping (`Tab` / `Shift + Tab`), `Escape` key dismissal, and focus restoration.
- **Multi-Criteria Project Search, Filter & Sort:** Combines keyword search, category filtering (`All`, `Web Development`, `Java`, `AI & Data`), and chronological sorting (`Newest First` / `Oldest First`) with dynamic empty-state feedback.
- **Live GitHub REST API Integration:** Asynchronously fetches and renders the latest public repositories for `@pewvv` using safe DOM construction (`document.createElement` and `textContent`) to reduce the risk of HTML injection, complete with error handling.
- **Persistent Theme State (`localStorage`):** Seamlessly toggles between Light Mode and Dark Mode with high-contrast accessibility overrides and saves the user's preference across sessions.
- **Contact Form Validation & Session Timer:** Validates form inputs on submission with inline error feedback and displays the elapsed time spent on the page (`MM:SS`). The form is a front-end demonstration and does not send messages.
- **Responsive Design:** Adapts cleanly across desktop, tablet, and narrow mobile viewports using CSS Grid (`minmax(min(100%, 300px), 1fr)`), Flexbox, and a mobile media query (`max-width: 600px`).

---

## 📁 Project Structure

    202331970-AlanoudHazazi-assignment4/
    ├── README.md
    ├── index.html
    ├── css/
    │   └── styles.css
    ├── js/
    │   └── script.js
    ├── assets/
    │   └── images/
    │       └── profile.jpg
    ├── docs/
    │   ├── ai-usage-report.md
    │   └── technical-documentation.md
    ├── presentation/
    │   ├── slides.pdf
    │   └── demo-video.mp4
    └── .gitignore

---

## 🚀 Setup & Local Installation

No build tools, package managers, or external dependencies are required to run this project.

### Option 1: Clone and Open Locally
1. **Clone the repository:**

      git clone https://github.com/pewvv/202331970-AlanoudHazazi-assignment4.git
      cd 202331970-AlanoudHazazi-assignment4

2. **Navigate into the project directory:**

       cd 202331970-AlanoudHazazi-assignment4

3. **Launch the application:**
   - **Using VS Code:** Install the **Live Server** extension in VS Code, right-click `index.html`, and select **Open with Live Server**.
   - **Using Python:** Run `python -m http.server 8000` in the project folder and visit `http://localhost:8000` in your browser.
   - **Direct Browser Open:** Double-click `index.html` to open it directly in any modern browser.

---

## 🤖 AI Tools Summary

AI tools were used responsibly as a development and review assistant throughout this project:
- **ChatGPT (OpenAI):** Assisted with code review, reducing HTML injection risks (`innerHTML` to `textContent`), implementing keyboard focus management for the project modal, improving CSS specificity and mobile responsiveness, and structuring documentation drafts.

For details of AI use and the academic integrity declaration, see [docs/ai-usage-report.md](docs/ai-usage-report.md). Complete conversations and intermediate AI-generated artifacts are submitted separately in the AI Evidence ZIP.

---

## 👩‍💻 Author

**Alanoud Hazazi** — B.S. in Computer Science, King Fahd University of Petroleum & Minerals (KFUPM)
- GitHub: [https://github.com/pewvv](https://github.com/pewvv)