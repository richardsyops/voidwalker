# Void-Walker — Personal Portfolio Website

A multi-page personal portfolio built with HTML, CSS and vanilla JavaScript. It presents selected software projects, development skills, design work and ways to connect.

## Pages

- `index.html` — overview and introduction.
- `about.html` — background and current learning focus.
- `skills.html` — technologies and creative capabilities.
- `projects.html` — selected projects with direct repository links.
- `services.html` — areas of work and capability.
- `contact.html` — public GitHub contact route.

## Improvements in this branch

- Fixed the broken JavaScript path used by all pages.
- Replaced the clickable menu container with an accessible button and expanded-state handling.
- Added Escape-key and navigation-link close behaviour.
- Removed the blocking page-load alert.
- Removed a fake email address and a form that claimed to send messages without a backend.
- Replaced placeholder project links with current repository links and honest project-status descriptions.
- Verified the JAMB CBT, Multi-LLM and Nkiru's Kitchen repository URLs.
- Added current Python, Firebase, FastAPI and SQLite work to the skills page.
- Added reduced-motion and keyboard-focus support.
- Removed unsupported numerical skill ratings and project/experience metrics.
- Updated education and current-focus copy.

## Run locally

From the repository root:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Quality check

The GitHub Actions workflow checks JavaScript syntax, local HTML references, document language, page titles, useful meta descriptions, image alt attributes and `noopener` on links opened in new tabs.

## Limitations

- This is a static portfolio; there is no backend or message-processing service.
- Contact currently links to the public GitHub profile. No direct email address is configured.
- Project statuses should be reviewed as work progresses. Do not describe experimental projects as production services.
- Browser testing, keyboard review and mobile QA are still required.

## License

No license has been selected. All rights reserved by the repository owner unless a license is added.
