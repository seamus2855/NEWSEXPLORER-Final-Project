# NewsExplorer - Final Project

NewsExplorer is an interactive, responsive single-page news aggregation web application built with React and Vite, paired with a custom Node.js/Express back-end API. Users can search for recent news articles across any topic using NewsAPI, create an account, log in, and save or manage their favorite articles in a personal profile.

## Project Links
- **Live Frontend App (Google Cloud Run):** https://newsexplorer-frontend-847644212119.us-east1.run.app
- **Live Backend API (Google Cloud Run):** https://newsexplorer-api-847644212119.us-east1.run.app
- **Project Repository:** https://github.com/seamus2855/NEWSEXPLORER-Final-Project
- **Video Demo (Loom):** https://loom.com/share/1b23e2911c21477c829fc65326e934c4

## Technologies Used
- **Frontend:** React 19, React Router v7, JavaScript (ES6+), HTML5, CSS3 (BEM methodology)
- **Backend:** Node.js, Express.js, MongoDB / Mongoose, JWT Authentication
- **Build Tool & Linting:** Vite, ESLint
- **External API:** NewsAPI
- **Cloud & Deployment:** Google Cloud Run, Docker, GitHub

## How to Download & Start Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/seamus2855/NEWSEXPLORER-Final-Project.git
   cd NEWSEXPLORER-Final-Project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory and configure your API base URL and NewsAPI key:
   ```env
   VITE_API_URL=http://localhost:3001
   VITE_NEWS_API_KEY=your_news_api_key_here
   ```

4. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open the local URL displayed in your terminal (typically `http://localhost:5173`) to view the application in your browser. *(If running the back-end locally as well, start it with `npm run dev` or `npm run start` inside your back-end folder.)*

## How to Build & Deploy (Google Cloud Run)

1. **Create a production build:**
   ```bash
   npm run build
   ```
   This compiles the application into the `dist/` directory.

2. **Deploy to Google Cloud Run:**
   Authenticate with the Google Cloud CLI, select your project, and deploy directly from source:
   ```bash
   gcloud auth login
   gcloud config set project YOUR_PROJECT_ID
   gcloud run deploy newsexplorer-frontend --source . --region us-east1 --allow-unauthenticated
   ```
