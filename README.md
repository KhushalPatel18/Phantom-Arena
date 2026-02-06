# Phantom Tour 4 - Esports Tournament Platform

## Overview
Phantom Tour 4 is a high-performance web application designed for organizing and managing esports tournaments. It features a sleek, dark-mode aesthetic tailored for gamers and supports games like Free Fire, BGMI, and Call of Duty.

## Features
- **Tournament Management**: Admins can create, edit, and manage tournaments.
- **Manual Registration System**: Users register for tournaments, entering a "Pending" state until approved by an admin.
- **Admin Dashboard**: A comprehensive control panel for managing users, approving registrations, and updating leaderboards.
- **Email Notifications**: Automated emails sent to users upon registration and approval status changes.
- **Dynamic Leaderboards**: Real-time point tables and ranking systems.
- **Responsive Design**: Fully optimized for desktop and mobile devices.

## Tech Stack
- **Framework**: Next.js (App Router)
- **Database**: MongoDB (Mongoose)
- **Styling**: Tailwind CSS
- **Authentication**: JWT (JSON Web Tokens)
- **Email Service**: Nodemailer

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB URI
- Email account for Nodemailer

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Copy `.env.example` to `.env.local` and fill in your details:
   ```bash
   cp .env.example .env.local
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

## Deployment
This project is configured for easy deployment on [Vercel](https://vercel.com).
1. Push your code to GitHub.
2. Import the project into Vercel.
3. Add your environment variables in the Vercel dashboard.
4. Deploy!
