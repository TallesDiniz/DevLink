# DevDiniz 🔗

A **Linktree-inspired** web application that allows users to create, manage, and share their personal links in one place. Built with a modern frontend stack focused on performance and developer experience.

---

## 📋 Table of Contents

- [About](#about)
- [Demo](#demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Scripts](#scripts)
- [Contributing](#contributing)
- [Author](#author)

---

## 📖 About

**DevDiniz** is a personal link management platform inspired by Linktree. Users can add, edit, and organize their social media profiles, portfolios, and any other links — all accessible from a single shareable page.

---

## 🌐 Demo

The application is live and deployed on Vercel:

**➡️ [https://dev-diniz-swart.vercel.app/](https://dev-diniz-swart.vercel.app/)**

---

## ✨ Features

- 🔗 Create and manage custom links
- ✏️ Edit links in real time
- 🔐 Authentication with Firebase
- ☁️ Data stored in Firebase Firestore
- 🎨 Clean and responsive UI
- ⚡ Fast performance with Vite
- 🔒 Type-safe codebase with TypeScript

---

## 🛠️ Tech Stack

| Technology | Description |
|---|---|
| [React](https://react.dev/) | UI library |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Vite](https://vitejs.dev/) | Build tool & dev server |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [React Router DOM](https://reactrouter.com/) | Client-side routing |
| [Firebase](https://firebase.google.com/) | Authentication & database |
| [ESLint](https://eslint.org/) | Code linting |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/TallesDiniz/DevDiniz.git
```

2. **Navigate to the project folder**
```bash
cd DevDiniz
```

3. **Install dependencies**
```bash
npm install
```

4. **Configure Firebase**

   Create a `.env` file in the root of the project and add your Firebase credentials:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

   > You can find these values in your [Firebase Console](https://console.firebase.google.com/) under **Project Settings**.

5. **Start the development server**
```bash
npm run dev
```

6. Open your browser and go to `http://localhost:5173`

---

## 📁 Project Structure

```
DevDiniz/
├── public/             # Static assets
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Application pages
│   ├── App.tsx         # Root component
│   └── main.tsx        # Entry point
├── index.html
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 📜 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/my-feature`)
3. Commit your changes (`git commit -m 'add my feature'`)
4. Push to the branch (`git push origin feature/my-feature`)
5. Open a Pull Request

---

## 👨‍💻 Author

Made by **Talles Diniz**

[![GitHub](https://img.shields.io/badge/GitHub-TallesDiniz-181717?style=flat&logo=github)](https://github.com/TallesDiniz)