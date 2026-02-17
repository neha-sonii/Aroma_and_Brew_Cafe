# Aroma & Brew Cafe Landing Page

Client-ready cafe landing page built with static frontend files and served via Express.

## Tech Stack

- Node.js
- Express
- HTML/CSS/Vanilla JavaScript

## Features

- Responsive landing page (desktop/tablet/mobile)
- Fixed navbar with top scroll progress bar
- Hero section with parallax-style background effect
- Signature products, menu tabs, about, location, gallery, testimonials, contact
- Testimonial slider with autoplay + controls
- Back-to-top button
- Custom favicon

## Run Locally

```bash
npm install
npm start
```

Open:

```text
http://localhost:3000
```

You can also set a custom port:

```bash
PORT=4000 npm start
```

On Windows PowerShell:

```powershell
$env:PORT=4000; npm start
```


If you update assets, bump query versions in `public/index.html` (for example `?v=7`) to avoid browser cache issues.

## Scripts

- `npm start`: Run production-style server
- `npm run dev`: Same as start (simple local dev mode)

