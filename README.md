# Vrinda Fashion

A responsive, frontend-only login and account creation interface for Vrinda Fashion.

## Features

- Customer sign-in form
- Customer account creation form
- Separate showroom staff sign-in view
- Password visibility controls
- Animated transitions between sign-in and registration panels
- Responsive layout for desktop and mobile screens
- Toast notifications for form actions
- Accessible labels, keyboard focus states, and screen-reader attributes

This project is a static UI demo. It does not include a backend, database, or real authentication system.

## Project structure

```text
Login Page/
|-- frontend/
|   |-- index.html
|   |-- styles.css
|   |-- script.js
|   `-- vrinda-fashion-emblem.png
|-- .gitignore
`-- README.md
```

## Run locally

No dependencies or build tools are required.

1. Open the project folder.
2. Open `frontend/index.html` directly in a web browser.

Alternatively, serve the `frontend` folder with any static server:

```powershell
cd frontend
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Usage

- Use **Sign Up** to switch to the account creation panel.
- Use **Sign In** to return to customer sign-in.
- Use **Staff Sign In** to display the showroom staff form.
- Use the eye button beside a password field to show or hide its value.
- Submitting a form displays a frontend notification. Submitted credentials are not stored or validated.

## Customization

- Update page content and form fields in `frontend/index.html`.
- Update colors, spacing, layout, and animations in `frontend/styles.css`.
- Update interface interactions and form behavior in `frontend/script.js`.
- Replace `frontend/vrinda-fashion-emblem.png` to change the favicon and project branding.

## Browser support

Use a modern browser with support for HTML, CSS, JavaScript, and `inert` attributes.
