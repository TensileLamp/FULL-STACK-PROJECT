# Event Volunteer Recruiter Portal (VolunLink)

A full-stack, production-ready MERN application for managing event volunteers.

## 🚀 Features

- **Modern UI/UX**: Built with Next.js 15, Tailwind CSS v4, and Framer Motion for a premium, startup-level aesthetic.
- **Role-Based Auth**: Secure JWT-based authentication for Students and Admins.
- **Atomic Slot Management**: Prevents overbooking using MongoDB transactions.
- **Admin Dashboard**: Create events, define roles, and export volunteer lists to CSV.
- **Student Dashboard**: Browse events, apply for roles, and track application status.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop.

## 🛠️ Tech Stack

- **Frontend**: Next.js (App Router), Tailwind CSS v4, Framer Motion, Lucide React
- **Backend**: Next.js API Routes, Mongoose, JWT, Bcrypt
- **Database**: MongoDB Atlas

## 📦 Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Create a `.env.local` file in the root and add:
   ```env
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_super_secret_key
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Access the App**:
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

- `src/app`: Application routes and pages
- `src/components`: Reusable UI and Layout components
- `src/lib`: Database and Auth utilities
- `src/models`: Mongoose schemas
- `src/middleware.ts`: Route protection and redirection
