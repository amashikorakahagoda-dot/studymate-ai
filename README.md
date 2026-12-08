# 🎓 StudyMate AI - Smart Study Planner

**StudyMate AI** is an AI-powered, full-stack web application designed to help students organize their studies efficiently. By leveraging the power of Artificial Intelligence, it generates personalized, day-by-day study schedules based on exam dates, available study hours, and specific weak areas.

## 🚀 Live Demo
👉 **[View Live Application](https://studymate-ai-three-sandy.vercel.app)**

---

## ✨ Key Features

*   **🤖 AI-Powered Study Plans:** Automatically generates personalized study schedules using Google Gemini AI.
*   **📊 Progress Tracking:** Visualizes study progress with interactive charts (Bar, Pie, and Line) using Recharts.
*   **🔐 Secure Authentication:** User login and registration powered by Supabase Auth.
*   **⏱️ Focus Mode:** Built-in Pomodoro timer (25 min) to help students maintain focus.
*   **💬 AI Study Buddy:** An integrated 24/7 AI chatbot to answer study-related questions instantly.
*   **📱 Fully Responsive:** Beautiful, modern UI (Emerald Green & Dark Slate theme) optimized for Desktop, Tablet, and Mobile.
*   **📧 Contact Form:** Integrated with Formspree for direct email support.
*   **📥 PDF Export:** Users can print or export their study plans as PDFs.

---

## 🛠️ Tech Stack

### Frontend
*   **Framework:** Next.js 15 (App Router)
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS
*   **Icons:** Lucide React
*   **Charts:** Recharts

### Backend & Database
*   **Database & Auth:** Supabase (PostgreSQL)
*   **Security:** Row Level Security (RLS) policies to ensure data privacy.

### AI & External Services
*   **AI Engine:** Google Gemini API (`gemini-3.5-flash-lite`)
*   **Email Service:** Formspree

### Deployment
*   **Hosting:** Vercel

---

## 📂 Project Structure

```text
├── app/
│   ├── api/                 # Backend API routes (Gemini AI, Chat)
│   ├── components/          # Reusable UI components (Sidebar, Navbar, Table)
│   ├── add-subject/         # Add new subject page
│   ├── analytics/           # Data visualization page
│   ├── dashboard/           # Main user dashboard
│   ├── help/                # Help center with FAQ & Contact form
│   ├── login/               # Authentication page
│   ├── notifications/       # User notifications
│   ├── settings/            # Profile & app settings
│   └── subject/[id]/        # Detailed study plan & timer page
├── lib/                     # Supabase client configuration
├── .env.local               # Environment variables (Not pushed to Git)
└── README.md
