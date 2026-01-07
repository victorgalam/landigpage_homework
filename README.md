# DANA.TRAILS - Nature Tours Landing Page

A modern, full-stack landing page for Dana, a licensed tour guide in Israel. Features include an AI-powered tour planner, lead management dashboard, and stunning visuals.

## 🚀 Tech Stack

- **Frontend:** React 19, Vite, TailwindCSS, Framer Motion
- **Backend:** Node.js, Express, TypeScript
- **Database:** MongoDB (with local JSON fallback)
- **AI:** Google Gemini API for tour planning

## 📦 Local Development

### Prerequisites
- Node.js 18+ and npm
- MongoDB connection string (optional - uses local storage fallback)

### Setup & Run

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd <project-folder>
   ```

2. **Install dependencies:**
   ```bash
   npm run install-all
   ```

3. **Run the images installation scripts:**
   ```bash
   # Run both to install all custom images
   install_images.bat
   install_gallery_images.bat
   ```

4. **Start development servers:**
   ```bash
   # Terminal 1: Frontend (port 3000)
   npm run dev

   # Terminal 2: Backend (port 5000)
   cd backend
   npm run dev
   ```

5. **Open your browser:**
   - Main site: `http://localhost:3000`
   - Leads dashboard: `http://localhost:5000/dashboard`

## 🌍 Production Deployment

### Build for Production

```bash
npm run build:full
```

This will:
1. Install all dependencies (frontend + backend)
2. Build the React frontend
3. Output the build to `backend/public/`

### Deploy to Cloud (Render, Railway, etc.)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy Settings:**
   - **Build Command:** `npm run build:full`
   - **Start Command:** `npm start`
   - **Port:** The app will use `process.env.PORT` or default to `5000`

3. **Environment Variables:**
   - `MONGODB_URI` (optional): Your MongoDB connection string
   - `PORT` (auto-set by most platforms)

### Access Your Deployed Site

- Main site: `https://your-app.onrender.com` (or your platform URL)
- Admin dashboard: `https://your-app.onrender.com/dashboard`

## 📁 Project Structure

```
/
├── components/          # React components
├── services/            # API & Gemini services
├── public/              
│   └── assets/          # Custom images
├── backend/
│   ├── server.ts        # Express backend
│   ├── dashboard.html   # Admin leads dashboard
│   ├── leads.json       # Local lead storage (if MongoDB unavailable)
│   └── public/          # Built frontend (after npm run build)
├── package.json         # Root scripts & dependencies
└── vite.config.ts       # Vite build configuration
```

## 🎨 Features

- ✅ AI-powered tour planning with Google Gemini
- ✅ Responsive design with custom animations
- ✅ Lead capture forms with validation
- ✅ Admin dashboard for lead management
- ✅ MongoDB integration with local fallback
- ✅ Custom-generated nature imagery
- ✅ Cinematic hero animations

## 📝 License

Private project - All rights reserved.
