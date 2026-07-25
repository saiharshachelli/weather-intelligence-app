# Weather Intelligence App

A modern, responsive weather application built with Google AI Studio App Build, synced to GitHub, and hosted on Cloudflare Pages. It fetches live data using the Open-Meteo Geocoding and Forecast APIs.

---

## 🚀 Build & Deployment Instructions

### 1. Build in Google AI Studio
1. Open **Google AI Studio App Build**.
2. Prompt the AI to build a Weather Intelligence web app utilizing the **Open-Meteo API** (Geocoding API for city search and Forecast API for weather parameters).
3. Verify the app's interactive preview.

### 2. Sync to GitHub
1. Connect Google AI Studio directly to your GitHub account.
2. Select or create the target repository (`weather-intelligence-app`).
3. Export and sync the generated source code directly to the repository's `main` branch.

### 3. Deploy to Cloudflare Pages
1. Log in to the **Cloudflare Dashboard** and navigate to **Workers & Pages**.
2. Click **Create application** $\rightarrow$ **Pages** $\rightarrow$ **Connect to Git**.
3. Select the `weather-intelligence-app` repository.
4. Set the build settings:
   - **Framework preset:** None / Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Click **Save and Deploy**.

---

## 🧪 Open-Meteo API Verification
- **Valid Searches:** Tested with cities like *London* and *Tokyo* to render real-time temperature, wind speed, and weather metrics.
- **Error Handling:** Tested with invalid inputs (e.g., `xyz123`) to ensure user-friendly error alerts.
