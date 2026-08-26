# Nouaamane Ait Sfia — Portfolio

Personal portfolio website for **Nouaamane Ait Sfia**, a full-stack developer based in Agadir, Morocco.

The site uses a developer-terminal-inspired interface to present professional experience, featured projects, technical skills, education, certifications, and contact details.

## Features

- Responsive layout with desktop sidebar and mobile navigation
- About section with profile summary and technology stack
- Experience timeline
- Featured GitHub projects with repository links
- Skills grouped by discipline
- Education and certifications section
- Interactive contact terminal with commands
- Smooth section navigation and active menu highlighting
- Reduced-motion support for accessibility

## Project structure

```text
.
├── index.html    # Portfolio content and page structure
├── styles.css    # Layout, theme, responsive styles, and animations
├── script.js     # Navigation, section tracking, and terminal behavior
└── README.md     # Project documentation
```

## Run locally

This is a static website and does not require a build step.

```bash
git clone https://github.com/nait-sfi/Portfolio.git
cd Portfolio
```

Open `index.html` in a browser, or serve the directory with any static web server:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Customization

- Update personal information and project content in `index.html`.
- Change colors, typography, spacing, and responsive behavior in `styles.css`.
- Update terminal commands and interactions in `script.js`.
- Replace the embedded avatar image in `index.html` if you want to use a different profile photo.

## Deployment

The site can be deployed to any static hosting provider, including:

- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages

No server-side runtime or environment variables are required.

## License

This portfolio is personal work. Contact the author before reusing its content, branding, or profile information.
