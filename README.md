# 🌱 Carbon Footprint Tracker

A web app that helps you log daily activities — transport, electricity, fuel, waste, and food — and see your estimated CO₂e impact over time. Built to make sustainability tracking simple, visual, and actionable.

**Live demo:** [carbon-tracker-lac.vercel.app](https://carbon-tracker-lac.vercel.app)

---

## ✨ Features

- **Dashboard** — at-a-glance overview of your carbon footprint
- **Add Data** — log activities across transport, energy, waste, and food
- **Take Quiz** — a guided quiz to estimate your baseline footprint
- **My Footprint** — detailed breakdown of your emissions by category
- **History** — track trends in your footprint over time
- **Tips & Actions** — personalized suggestions to reduce your impact
- **Profile** — manage your personal info
- **Settings**
  - Switch units (kg / lb CO₂e) and light/dark theme
  - Toggle notifications and weekly email summaries
  - Change password, review privacy info, export your data as JSON, or delete your account
- **Authentication** — sign in with Email/Password, Phone, or Google

---

## 🛠️ Tech Stack

| Layer          | Technology                          |
|----------------|--------------------------------------|
| Frontend       | HTML, CSS, Vanilla JavaScript        |
| Auth & Data    | Firebase Authentication & Firestore  |
| Hosting        | Vercel                               |

---

## 🚀 Getting Started

### Prerequisites
- A [Firebase](https://console.firebase.google.com/) project with **Authentication** (Email/Password, Phone, Google) and **Firestore** enabled
- [Node.js](https://nodejs.org/) if you plan to use any local tooling (optional for a static site)

### Setup

1. **Clone the repo**
   ```bash
   git clone https://github.com/YOUR-USERNAME/carbon-tracker.git
   cd carbon-tracker
   ```

2. **Add your Firebase config**
   Update the Firebase config object (in your `js/` config file) with your own project's credentials from **Firebase Console → Project Settings → General**.

3. **Run locally**
   Open `index.html` directly in a browser, or serve the folder with any static server, e.g.:
   ```bash
   npx serve .
   ```

4. **Authorize localhost**
   In **Firebase Console → Authentication → Settings → Authorised domains**, make sure `localhost` is listed — otherwise Google sign-in will fail locally.

---

## 📦 Deployment

This project deploys as a static site on **Vercel**.

1. Push your code to GitHub.
2. In [Vercel](https://vercel.com), import the repo (Framework Preset: **Other**, no build command needed).
3. After deploying, copy your live domain (e.g. `your-project.vercel.app`).
4. Add that domain to **Firebase Console → Authentication → Settings → Authorised domains** — without this step, Google sign-in will fail with `auth/unauthorized-domain` on the live site.

---

## 📁 Project Structure

```
carbon-tracker/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── theme.js
│   ├── auth-guard.js
│   ├── topbar.js
│   ├── data.js
│   └── settings.js
├── pages/
│   ├── add-data.html
│   ├── my-footprint.html
│   ├── history.html
│   ├── tips.html
│   ├── profile.html
│   └── settings.html
└── quiz/
    └── quiz.html
```

*(Adjust to match your actual folder layout.)*

---

## 🔒 Privacy

All entries and profile data are stored in Firestore, tied to your authenticated account. Use **Settings → Data Export** to download a copy of your data, or **Settings → Delete Account** to permanently erase it.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome. Feel free to open a pull request or file an issue.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

*Small steps today, better world tomorrow. 💚*
