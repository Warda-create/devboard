# DevBoard 🚀

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![React](https://img.shields.io/badge/React-TypeScript-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38BDF8)
![Zustand](https://img.shields.io/badge/Zustand-State_Management-orange)

A modern and scalable project management dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Zustand**.

DevBoard helps users manage projects, organize tasks, and track workflow progress using a clean Kanban-style interface with modern SaaS-inspired UI.

---

# 🌐 Live Demo

👉 https://devboard-lyart.vercel.app

---

# ✨ Features

- 🔐 Authentication system (Login / Signup)
- 👤 User-specific projects and tasks
- 📁 Create and manage projects
- 🗂 Dynamic project pages
- 📌 Task management system
- 📊 Dashboard analytics & stats
- 🧭 Sidebar + Topbar layout system
- ⚡ Optimistic UI updates
- 🎯 Drag & drop Kanban board
- 🎨 Modern responsive SaaS UI
- 🌈 Glassmorphism login/signup pages
- 💾 LocalStorage-based persistence
- 🧩 Reusable UI component system
- 🛡 Protected routes with middleware
- 📱 Fully mobile responsive design

---

# 🧠 What I Learned

- Next.js App Router architecture
- Scalable frontend structure
- Zustand global state management
- Protected routes via middleware
- Dynamic routing ([id] pages)
- UI component reusability
- Optimistic UI updates
- LocalStorage-based auth system
- SaaS dashboard design patterns

---

# ⚡ Key Challenges Solved

- User-specific project isolation
- Task filtering & status management
- Drag & drop Kanban system
- Dynamic route handling
- Scalable frontend architecture
- State synchronization across components

---

# 📂 Project Structure

devboard/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── (auth)/
│   │   ├── login/
│   │   └── signup/
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   └── tasks/
│   │       └── page.tsx
├── components/
│   ├── ui/
│   ├── layout/
│   ├── dashboard/
│   ├── projects/
│   └── tasks/
├── hooks/
├── services/
├── store/
├── types/
├── utils/
├── middleware.ts
├── public/
├── package.json

---

# 🔐 Authentication System

Mock auth using LocalStorage  
Protected routes via middleware  
User-based data separation  
Login / Signup flow  

---

# 📊 Modules

## Dashboard
Project overview  
Activity feed  
Stats cards  

## Projects
Create / edit / delete projects  
Dynamic project pages  
Project status tracking  

## Tasks
Kanban board system  
Drag & drop tasks  
Priority & status management  
Filtering system  

---

# 🎨 UI Highlights

SaaS-inspired UI design  
Glassmorphism login/signup pages  
Clean dashboard layout  
Responsive grid system  
Reusable components  
Smooth transitions  

---

# ⚡ Performance

Optimistic UI updates  
Lightweight state management (Zustand)  
Component-based architecture  
Fast client-side interactions  
Modular folder structure  

---

# 🚀 Getting Started

git clone https://github.com/Warda-create/devboard.git  
cd devboard  
npm install  
npm run dev  

Open: http://localhost:3000  

---

# 🌐 Deployment

Live URL: https://devboard-lyart.vercel.app  
GitHub: https://github.com/Warda-create/devboard  
Deploy on Vercel: https://vercel.com  

---

# 🔮 Future Improvements

Backend integration  
Database support  
Real-time updates  
Notifications system  
Dark mode toggle  
File uploads  
Team collaboration  
Role-based access control  
Calendar integration  

---

# 👨‍💻 Author

Built with ❤️ by Warda-create (https://github.com/Warda-create) using Next.js, TypeScript, Tailwind CSS, and Zustand.

---

# 📄 License

MIT License