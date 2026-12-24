# React Portfolio

React Portfolio is a single page portfolio built with React. It brings the introduction, selected projects, about section, and contact links together in one responsive scrolling layout.

## Run locally

1. Install dependencies with npm install.
2. Start the development server with npm start.
3. Create a production build with npm run build.

## Features

- Responsive one page navigation and mobile menu
- Scroll reveal animations powered by AOS
- Dark and light themes saved in local storage
- Project cards and technology filtering loaded from public/data/projects.json
- Resume download, EmailJS contact form, and GitHub/LinkedIn links

The EmailJS contact form reads its service ID, template ID, and public key from a local .env file. The repository ignore rules already exclude .env files.
