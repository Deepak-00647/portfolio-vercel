# Deepak A — Cybersecurity & Computer Science Portfolio

A modern, responsive, fast, and recruiter-friendly personal portfolio website built with pure HTML5, CSS3, and vanilla JavaScript.

- **Live URL:** [https://deepak-a-portfolio.surge.sh](https://deepak-a-portfolio.surge.sh)
- **Primary Domain:** `deepak-a-portfolio.surge.sh`

---

## 📁 Project Structure

```
deepak-portfolio/
│
├── index.html              # Main HTML structure (Semantic, SEO, Open Graph)
├── style.css               # Modern 2026 dark/light CSS styling & responsive layouts
├── script.js               # Theme toggle, mobile drawer, scrollspy, copy actions
├── CNAME                   # Permanent Surge domain binding
├── README.md               # Documentation & future update instructions
│
├── assets/
│   ├── icons/              # SVG icon assets (shield, code, terminal, etc.)
│   └── images/             # Image directory (cleanly prepped for future photo)
│
└── resume/
    └── Deepak_Resume.pdf   # Downloadable official résumé in PDF format
```

---

## 🚀 How to Run Locally

You can test the website locally in any browser:

### Option 1: Direct File
Double-click `index.html` to open it in your browser.

### Option 2: Local HTTP Server (Recommended)
Using Python:
```bash
# In the portfolio directory:
python -m http.server 8000
```
Open `http://localhost:8000` in your browser.

---

## ⚡ How to Deploy or Update on Surge

Because of the `CNAME` file in the project folder, your Surge domain is locked to **`deepak-a-portfolio.surge.sh`**.

### Simple Update Command:
Whenever you edit your website, run:

```bash
npx surge ./
```
or if you install surge globally (`npm install -g surge`):
```bash
surge ./
```

Surge will automatically read the `CNAME` file and update **`https://deepak-a-portfolio.surge.sh`** without changing the URL.

---

## 🛠️ Step-by-Step Guide for Future Updates

### 1. How to Add or Change Skills
1. Open `index.html`.
2. Scroll to `<section id="skills">`.
3. Locate the appropriate category (e.g. Cybersecurity, Networking, Programming, Web Development, Database).
4. Add or modify the `<li class="skill-item">...</li>` block.
5. Save and run `npx surge ./`.

### 2. How to Add or Update Projects
1. Open `index.html`.
2. Scroll to `<section id="projects">`.
3. Duplicate or modify the `<article class="featured-project-card">` block.
4. Update the title, description, key features, tech stack tags, and GitHub repository link.
5. Save and run `npx surge ./`.

### 3. How to Replace Your Résumé PDF
1. Replace the file `resume/Deepak_Resume.pdf` with your new PDF file (keeping the filename `Deepak_Resume.pdf`).
2. Run `npx surge ./`.
3. Your live download button will immediately serve the updated resume!

### 4. How to Update Contact Details or Social Links
1. Open `index.html`.
2. Scroll to `<section id="contact">`.
3. Update your email, phone number, LinkedIn URL, or GitHub URL.
4. Update the `data-copy` attribute on copy buttons if phone/email changes.
5. Save and run `npx surge ./`.

### 5. How to Add a Profile Picture in the Future (Optional)
If you decide to add a photo later:
1. Place your image in `assets/images/profile.jpg`.
2. In `index.html`, inside `<div class="hero-container">`, you can add an image container with `<img src="assets/images/profile.jpg" alt="Deepak A" class="hero-avatar" />`.
3. In `style.css`, add appropriate sizing (e.g. `border-radius: 50%; width: 220px; height: 220px; object-fit: cover; border: 2px solid var(--accent-cyan);`).
4. Save and run `npx surge ./`.

---

## 🔒 Security & Privacy Notes
- 100% static client-side architecture.
- No exposed passwords or API keys.
- Clean semantic HTML with accessible focus rings and ARIA support.
- No tracking cookies or external invasive scripts.
