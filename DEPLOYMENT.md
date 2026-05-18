# 🚀 Steamy Mugs Website Deployment Guide

This guide contains step-by-step instructions for deploying your **Steamy Mugs Boutique Roastery & Café** website. You can choose to deploy it as a **static website** (easiest and completely free) or as a **Node.js application** (cross-platform, dynamically served).

---

## 📁 Package Files Overview

Your project now contains the following files ready for deployment:

| File | Purpose | Why it is here |
| :--- | :--- | :--- |
| **`index.html`** | The main landing page | A copy of `code.html` renamed to standard `index.html` so hosting platforms automatically recognize it as the default homepage. |
| **`code.html`** | Original HTML source | Kept for your historical reference and local backup. |
| **`server.js`** | Production Node.js server | A cross-platform, zero-dependency server using built-in Node modules to run the site on Linux/macOS/Windows and Node.js hosts. |
| **`package.json`** | Node.js project manifest | Configures startup scripts and defines metadata for platforms like Render or Heroku. |
| **`server.ps1`** | Windows local runner | Local PowerShell server script for testing. |
| **`screen.png`** | Brand screenshot asset | Visual asset used for previewing the premium brand style. |
| **`DESIGN.md`** | Design System Specs | Documentation of the luxury minimalist branding system, color schemes, typography, and visual assets. |
| **`.gitignore`** | Git exclusion list | Prevents temporary or operating system files from being pushed to your Git repository. |

---

## ⚡ Option 1: Static Hosting (Recommended, Easiest, 100% Free)

Since the website is self-contained with CDN-based assets (Tailwind, Google Fonts), static hosting is the fastest and most efficient deployment method.

### 🌐 Method A: Netlify (Zero-Config, Instant Upload)
1. Go to [Netlify](https://www.netlify.com/) and log in (or create a free account).
2. Go to **Sites** and scroll down to the **"Drag and drop your site folder"** section.
3. Drag and drop the entire `code` folder containing `index.html` and `screen.png`.
4. Netlify will upload and deploy the site in **5 seconds**! It will give you a live, shareable URL immediately.

### 🔺 Method B: Vercel (GitHub Integration or CLI)
**Via GitHub:**
1. Push your project to a GitHub repository.
2. Go to [Vercel](https://vercel.com/) and sign up / log in with GitHub.
3. Click **Add New** > **Project** and import your repository.
4. Leave all settings at default (Vercel automatically detects the HTML structure) and click **Deploy**.

**Via Vercel CLI (No Git needed):**
1. Open PowerShell / Command Prompt in your folder and run:
   ```bash
   npm i -g vercel
   vercel
   ```
2. Follow the prompt to log in and deploy.

### 🐙 Method C: GitHub Pages
1. Push your project folder to a new public GitHub repository.
2. Go to your repository **Settings** on GitHub.
3. Scroll down to the **Pages** section in the left sidebar.
4. Under **Build and deployment**, set the source to **Deploy from a branch**.
5. Select the **main** (or `master`) branch and the `/ (root)` folder, then click **Save**.
6. Your website will be live at `https://<your-username>.github.io/<your-repo-name>/` within 1–2 minutes!

---

## 🖥️ Option 2: Full Node.js App Hosting (Render, Heroku, Railway)

If you want to host it as a Node.js web server running our high-performance `server.js`:

### ☁️ Method A: Render (Free Tier Available)
1. Push your code to GitHub.
2. Go to [Render](https://render.com/) and create a free account.
3. Click **New +** and select **Web Service**.
4. Connect your GitHub repository.
5. In the settings, configure:
   - **Environment:** `Node`
   - **Build Command:** (Leave blank or enter `npm install` if you add packages later)
   - **Start Command:** `npm start` (which executes `node server.js` as defined in `package.json`)
6. Click **Deploy Web Service**. Render will spin up a secure, containerized environment and serve your website globally!

---

## 💻 Local Execution Guide

If you want to test these deployment files locally on your own computer or team members' machines:

### 🟢 Using Node.js (All Operating Systems)
Make sure you have [Node.js](https://nodejs.org/) installed:
1. Open terminal/PowerShell in the project directory.
2. Run:
   ```bash
   npm run dev
   ```
   *or*
   ```bash
   node server.js
   ```
3. Open your browser and navigate to `http://localhost:8000/`.

### 🟦 Using PowerShell (Windows Only)
1. Run the existing PowerShell script:
   ```powershell
   ./server.ps1
   ```
2. Open your browser and navigate to `http://localhost:8000/`.
