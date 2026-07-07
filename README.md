# 📓 My Learning Journal

A personal blog-style website documenting a web development learning journey. Built with vanilla HTML, CSS, and JavaScript — no frameworks or build tools required.

## Table of Contents

- [About](#about)
- [Features](#features)
- [Demo](#demo)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Planned Improvements](#planned-improvements)
- [Contributing](#contributing)
- [License](#license)

---

## About

**My Learning Journal** is a static blog that chronicles a frontend development learning path. Articles are stored in a JSON file and rendered dynamically, with a shared header and footer loaded via the Fetch API.

---

## Features

- **Blog feed** — Article cards loaded dynamically from a JSON data file
- **Individual article pages** — Each card links to `article.html?id=` which renders the full post dynamically
- **Responsive layout** — Mobile-first grid that collapses to a single column on small screens
- **View More / Show Less** — Pagination-style toggle for the article list on mobile
- **HTML partials** — Shared header and footer injected via `fetch` to avoid duplication
- **About page** — Author bio and background

---

## Demo

> _Add your deployment URL here (e.g. GitHub Pages, Netlify)_

---

## Screenshots

> _Add screenshots here_

---

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- A local HTTP server — the site uses `fetch` and **cannot** be opened as a plain file

### Installation

1. Clone or download this repository:
   ```bash
   git clone https://github.com/your-username/learningjournal.git
   ```
2. Open the project folder:
   ```bash
   cd learningjournal
   ```
3. Start a local server using one of the options below:

   **VS Code Live Server**
   - Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension.
   - Right-click `index.html` → **Open with Live Server**.

   **Python**
   ```bash
   python -m http.server 8080
   ```

   **Node.js**
   ```bash
   npx serve .
   ```

---

## Usage

1. **Browse articles** — scroll the home page to see all blog posts.
2. **View More** — on mobile, click **View More** to load additional articles.
3. **Read an article** — click any article title or hero link to open the full post.
4. **About page** — click the About link in the header to learn about the author.
5. **Add a new post** — append an entry to `scripts/data.json`:
   ```json
   {
     "id": 7,
     "image": "images/your-image.png",
     "date": "JULY 07, 2026",
     "title": "Your Post Title",
     "description": "A short summary of what you learned.",
     "content": "The full body text of your article goes here."
   }
   ```

---

## Project Structure

```
learningjournal/
├── index.html          # Home / blog feed
├── article.html        # Single article page
├── about.html          # About the author
├── css/
│   └── index.css       # Global styles
├── images/             # Article thumbnails and profile photo
├── partials/
│   ├── header.html     # Shared site header
│   └── footer.html     # Shared site footer
└── scripts/
    ├── data.json        # Blog post data (id, title, date, image, description, content)
    ├── article.js       # Article page — reads ?id= and renders the matching post
    ├── index.js         # Feed rendering & View More logic
    └── partials.js      # HTML partial loader
```

---

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure & semantic markup |
| CSS3 | Layout (Flexbox / Grid), responsive design |
| JavaScript (ES6+) | DOM manipulation, Fetch API, media queries |
| [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3) | Typography (Google Fonts) |

---

## Planned Improvements

- [x] Full article content in `data.json`
- [x] Individual article pages via query parameter routing
- [ ] Search / filter by title or date
- [ ] Dark mode toggle
- [ ] Loading spinner on initial fetch
- [ ] Favicon to the website for better branding
- [ ] Error handling for failed data requests
- [ ] Commenting system
- [ ] favorite articles or bookmark them for later reading
- [ ] Share articles on social media platforms

---

## Contributing

Contributions are welcome! To get started:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

Please keep changes focused and include a clear description in your PR.

---

## License

This project is open source and available under the [MIT License](LICENSE).
