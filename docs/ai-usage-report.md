# AI Usage Report – Assignment 3
## 1. Tools Used & Use Cases
**ChatGPT (OpenAI; model: [6])** was used as a programming assistant while extending an existing HTML, CSS, and JavaScript personal portfolio from Assignment 2 to Assignment 3. Assistance in this chat included:

- Interpreting the Assignment 3 instructions and identifying which Assignment 2 features could be reused.
- Explaining how to combine project keyword search, category filtering, and date sorting.
- Reviewing JavaScript for GitHub REST API integration, including `fetch()`, `async/await`, dynamic repository cards, empty results, and error handling.
- Explaining a visitor time-on-site counter using `setInterval()`, elapsed seconds, and `padStart()`.
- Reviewing CSS for responsive filter controls, timer styling, and dark-mode heading contrast.
- Identifying potential bugs, including a malformed email-validation regular expression, mismatched HTML/JavaScript timer IDs, and unsafe insertion of API data using `innerHTML`.
- Explaining how to test the website with Live Server and browser developer tools.
- Assisting with documentation drafts, including technical documentation and this report.

## 2. Benefits and Challenges

### Benefits

ChatGPT helped break down the assignment into smaller tasks and explain the purpose of JavaScript methods and browser APIs. Suggested code and troubleshooting advice helped me understand how to combine several controls in one filtering function and how to display GitHub repository data in the page. CSS explanations helped me identify why headings were difficult to read in dark mode.

### Challenges and Limitations

AI-generated suggestions needed checking against my actual HTML IDs, file structure, and existing code. For example, the timer ID needed to match between HTML and JavaScript, and the GitHub API URL needed to remain a plain JavaScript template string rather than a formatted Markdown link. A suggested email-validation expression also needed correction. ChatGPT could review pasted code and screenshots but could not establish that all features passed browser tests without my verification.

## 3. Learning Outcomes

Through this work, I learned or practiced:

- Reading custom HTML `data-category` and `data-date` attributes in JavaScript.
- Combining search and category conditions with `includes()`, `&&`, and `||`.
- Sorting project cards with `sort()` and updating their order with `appendChild()`.
- Fetching data from an external REST API and handling asynchronous responses and errors.
- Updating the DOM to display repository information and status messages.
- Using `localStorage` to retain a dark-mode preference.
- Implementing an elapsed-time display with `setInterval()`, `Math.floor()`, and `padStart()`.
- Debugging CSS specificity and checking browser Console messages.


## 4. Responsible Use, Modifications, and Verification

I used AI suggestions as guidance rather than treating them as automatically correct. The conversation includes my own HTML, CSS, and JavaScript drafts submitted for review, followed by explanations and suggested changes. I should be able to explain the final submitted code and identify which parts were AI-assisted.

## 5. AI Usage Log

| ID | Tool (model) | Date | Purpose | Files affected | What I changed and how I verified it |
| --- | --- | --- | --- | --- | --- |
| C01 | ChatGPT ([verify model]) | [date] | Understand Assignment 3 and plan upgrades to Assignment 2 portfolio | `README.md`, `index.html`, `js/script.js`, `css/styles.css` | [Describe planning decisions and actual changes] |
| C02 | ChatGPT ([verify model]) | [date] | Review HTML and implement combined search, category filter, and date sorting | `index.html`, `js/script.js`, `css/styles.css` | [Describe modifications and tests] |
| C03 | ChatGPT ([verify model]) | [date] | Add and review GitHub repository API integration | `index.html`, `js/script.js` | [Describe modifications, API results, and error tests] |
| C04 | ChatGPT ([verify model]) | [date] | Add and review visitor time-on-site counter | `index.html`, `js/script.js`, `css/styles.css` | [Describe ID matching and timer tests] |
| C05 | ChatGPT ([verify model]) | [date] | Improve CSS for new controls and troubleshoot dark-mode headings using screenshots | `css/styles.css` | [Describe applied CSS rules and visual checks] |
| A01 | ChatGPT ([verify model]) | [date] | Draft technical documentation | `docs/technical-documentation.md` | [Describe review and edits to the draft] |
| A02 | ChatGPT ([verify model]) | [date] | Draft AI usage report | `docs/ai-usage-report.md` | [Describe fact-checking, completion of placeholders, and edits] |


## 6. AI Usage Declaration

- **Student Name:** Alanoud Hazazi
- **Student ID:** 202331970
- **Date:** 2026-11-21

> I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.