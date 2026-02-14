# Sai Kalyan Portfolio

Personal portfolio website for Sai Kalyan, focused on Cloud Platform Engineering, DevOps, and Site Reliability Engineering.

## Overview

This site highlights:
- Professional summary and quantified impact
- Experience across Boost Mobile, Walmart, Axon, T-Mobile, and JKS Soft Tech
- Skills matrix (cloud, containers, IaC/automation, CI/CD, observability, security)
- Selected projects
- Certifications and education

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Typed.js (for hero text animation)

## Project Structure

- `index.html`: Main page content and section structure
- `styles.css`: Styling, layout, responsive behavior, and theme
- `app.js`: Navigation interactions, scroll behavior, reveal animations, and typed hero text

## Run Locally

Because this is a static site, you can open `index.html` directly in a browser.

For a local server experience:

```bash
cd saikalyancloud.github.io
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deployment

This repository is intended for GitHub Pages deployment via the default branch.

After pushing changes, the site is published at:

- `https://saikalyancloud.github.io/`

## Preview

- Add a screenshot file such as `preview.png` in the repo root to match the Open Graph metadata in `index.html`.
- Recommended size: `1200x630`.

## Customization Guide

Update these sections in `index.html` when tailoring content:

- Hero summary and top impact metrics
- Experience cards (role, dates, bullets)
- Skills matrix categories and tools
- Projects with measurable outcomes
- Certifications and education
- Contact links (phone, email, GitHub, LinkedIn)

## Performance and Accessibility Notes

- Semantic structure uses headings, landmarks, and a skip link.
- Navigation supports keyboard access and smooth in-page scrolling.
- Keep images optimized and compressed before adding them.
- Avoid very long bullet lists in a single card on mobile.

## SEO and Social Metadata

Configured in `index.html`:

- `meta description` and `meta keywords`
- Open Graph tags: `og:title`, `og:description`, `og:image`, `og:url`
- JSON-LD schema for `Person`

Update these values whenever branding or links change.

## Recent Updates

- Replaced template placeholders with real experience content and measurable impact.
- Updated skills matrix with cloud, containers, automation, observability, and security tools.
- Added project entries, certifications, and education.
- Added interactive UI behavior and styling in `app.js` and `styles.css`.

## License

No license is currently defined.

If you want this repository to be open for reuse, add a `LICENSE` file (for example, MIT).
