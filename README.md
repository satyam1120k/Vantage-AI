# Vantage AI - Frontend 🚀

Vantage AI is a premium, AI-powered resume analyzer that helps job seekers evaluate how well their resumes match their target job descriptions. 

This repository contains the **Frontend** application, built with a modern React tech stack and a stunning glassmorphism UI design.

**🌐 Live Demo:** [https://satyam1120k.github.io/Vantage-AI/](https://satyam1120k.github.io/Vantage-AI/)  
**🔗 Backend Repository:** [Vantage AI Backend](https://vantage-ai-backend.vercel.app) *(Currently hosted on Vercel)*

---

## ✨ Features

- **Dynamic Analysis Dashboard**: Visualizes your match score with an animated circular progress ring.
- **AI Insights**: Clearly displays an Executive Summary, Missing Key Skills, and Actionable Improvement Suggestions.
- **Drag-and-Drop Support**: Seamless, intuitive PDF file uploader.
- **Light & Dark Mode**: Automatically detects system preferences and allows manual toggling with persistent saving.
- **Premium Aesthetics**: Utilizes "glassmorphism" panels, blurred gradient backgrounds, and micro-animations for a highly professional feel.

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4 (Zero-config, native CSS variables)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: GitHub Pages (`gh-pages` npm package)

## 💻 Running Locally

To run the frontend on your local machine, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/satyam1120k/Vantage-AI.git
   cd Vantage-AI
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory (optional) and specify your backend URL:
   ```env
   VITE_API_URL=http://localhost:8000
   ```
   *(By default, it falls back to the production Vercel backend if not specified).*

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open in browser:**
   Visit `http://localhost:5173/`

## 🚀 Deployment

This project is deployed using the `gh-pages` npm package. To push a new build directly to GitHub Pages, simply run:

```bash
npm run deploy
```

*(Ensure your GitHub repository settings under Settings > Pages are set to deploy from the `gh-pages` branch).*
