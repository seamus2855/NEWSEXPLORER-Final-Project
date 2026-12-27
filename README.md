$readmeContent = @"
# NewsExplorer — Final Project

An interactive, responsive single-page news aggregation and search application built with React, Vite, Node.js, Express, and MongoDB. Users can search worldwide news topics via the NewsAPI proxy service, read full articles, and register or sign in to save and manage bookmarked articles in their personal profile.

## 🔗 Project Links

- **Live Frontend Application (Google Cloud Run):** [https://run.app](https://run.app)
- **Live Backend API (Google Cloud Run):** [https://run.app](https://run.app)
- **Frontend Repository:** [https://github.com/seamus2855/NEWSEXPLORER-Final-Project](https://github.com/seamus2855/NEWSEXPLORER-Final-Project)
- **Project Video Demonstration (Loom):** [https://www.loom.com/share/1b23e2911c21477c829fc65326e934c4](https://www.loom.com/share/1b23e2911c21477c829fc65326e934c4)

---

## 🛠️ Infrastructure & Tech Stack

- **Frontend Library:** React 19 (Functional components with custom hooks and Context API)
- **Build Tool & Dev Server:** Vite 8 (Optimized asset bundling)
- **Routing:** React Router v7 (`BrowserRouter` with protected route guards)
- **Backend & Database:** Node.js, Express 5, MongoDB Atlas, JWT Authentication
- **Cloud Hosting:** Google Cloud Run (Containerized frontend and backend services)
- **Data Integration:** NewsAPI Proxy Service (`https://nomoreparties.co`)
- **Code Quality:** ESLint 10 with React Hooks rules

---

## 📥 Local Installation and Execution Instructions

Follow these steps to run the project locally:

1. **Clone the repository:**

   ```bash
   git clone https://github.com
   cd NEWSEXPLORER-Final-Project
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run the linter:**

   ```bash
   npm run lint
   ```

4. **Start the local Vite development server:**

   ```bash
   npm run dev
   ```

   _Open the local address printed in your terminal (typically `http://localhost:5173`) in your browser._

5. **Build and deploy to Google Cloud Run:**

   ```bash
   npm run build
   gcloud run deploy newsexplorer-frontend --source . --region us-east1 --allow-unauthenticated
   ```

---

## 🔒 API & Environment Configuration

- **News Search (`src/utils/NewsApi.js`):** Connects to the TripleTen NewsAPI proxy (`https://nomoreparties.co`).
- **Authentication & Saved Articles (`src/utils/auth.js` & `src/utils/MainApi.js`):** Connects to the deployed Express/MongoDB backend API (`https://run.app`).
"@

[System.IO.File]::WriteAllText("$PWD\README.md", $readmeContent, (New-Object System.Text.UTF8Encoding $false))
