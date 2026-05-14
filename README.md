# PHARMASCAN-AI — Autonomous Healthcare Agent

Your intelligent healthcare companion powered by Google Gemini AI. Scan prescriptions, identify medicines, and get instant AI-powered answers about medications.

## 🚀 Features

- **📋 Prescription Scanner**: Upload or capture handwritten prescriptions to get them transcribed and summarized
- **💊 Medicine Identifier**: Take a photo of any medicine and ask questions about it
- **💬 AI Medical Assistant**: Chat with an AI to get information about medicines, dosages, and side effects

## 🛠️ Tech Stack

- **Framework**: Next.js 15.3 (App Router)
- **AI**: Google Gemini (via GenKit)
- **UI**: Radix UI + Tailwind CSS
- **Language**: TypeScript
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Google Gemini API Key

## ⚡ Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/azanlatif/PHARMASCAN-AI.git
   cd PHARMASCAN-AI
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```
   GOOGLE_GENAI_API_KEY=your_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to [http://localhost:9002](http://localhost:9002)

## 🔒 Security & Privacy

This application processes sensitive medical information. Please ensure:
- Your API key is kept secure and never committed to version control
- The `.env` file is listed in `.gitignore`
- Users are informed about data being sent to Google's Gemini API

## 👨‍💻 Developer

**Azan Latif**

---

© 2026 PHARMASCAN-AI. All rights reserved.
