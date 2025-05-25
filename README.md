# 🌿 Plant Care Tracker

Welcome to **Plant Care Tracker**, a full-stack, mobile-responsive web application designed to help users monitor and manage the care of their indoor and outdoor plants.

## 🌐 Live Website

👉 [Visit Live Site](https://plant-care-tracker-musfika21.netlify.app/)

---

## 🚀 Features

- 🔐 **User Authentication** with Email/Password & Google Login.
- 🌱 **Add, Update, Delete, and View** your personal plants.
- 📊 **All Plants Dashboard** with sorting and filtering options.
- 🎯 **Responsive Design** for mobile, tablet, and desktop.
- 🎨 **Creative UI** with themed plant category design.
- 💡 **Error/Success Feedback** with SweetAlert2 and Toast.
- 🌓 **Dark/Light Mode Toggle** for better accessibility.
- 📅 **Watering Reminders** and Care Level classification.
- 🧠 **Tech Used**: React, Express.js, MongoDB, TailwindCSS, Lottie.

---


## 🧩 Pages & Functionalities

### 🔐 Authentication
- Login with email/password , Google OAuth and GitHub Auth .
- Register with secure password validation.
- Redirect back to requested private route after login.
- User avatar and logout visible after login.

### 🏠 Home Page
- Slider with plant care tips (3+ slides).
- “New Plants” section (6+ cards from DB).
- Sections like: “Top Plant Care Mistakes”, “Beginner-Friendly Plants”.

### ➕ Add Plant (Private Route)
- Form with: Image, Plant Name, Category, Care Level, Watering Frequency, Last/Next Water Date, Health, and user info.
- Dropdowns for category and care level.
- SweetAlert2/Toast success message.

### 📋 All Plants
- Display all plant entries in a table.
- “View Details” button on each row.
- Sort by Care Level or Next Watering Date.

### 📄 View Details (Private Route)
- Styled single plant detail page with full info.

### 🌿 My Plants (Private Route)
- Show plants added by the logged-in user.
- Buttons to Update or Delete (with confirmation modal).

### ✏️ Update Plant
- Pre-filled form to update plant info.
- Success message after updating.

### 🚫 404 Page
- Custom-designed creative 404 page.

### 🌀 Spinner
- Loader while fetching data.

---

## 🛠️ Tech Stack

| Frontend | Backend |
|----------|---------|
| React | Node.js |
| React Router DOM | Express.js |
| TailwindCSS | MongoDB |
| Firebase Auth | JWT |
| SweetAlert2 / Toastify | Dotenv |
| Lottie React | CORS |

---

## ✨ Bonus Features

- 🔁 Sorting by Care Level / Next Water Date.
- 🌙 Dark / Light Mode Toggle.
- 📅 Date-fns for date formatting.
- 🎉 Lottie Animations for UX.
- 🧠 Tooltips for interactive elements.

---

## 📞 Contact

- Created by [Musfika Iqfat Momo](https://github.com/musfika21)
- Email: musfikaiqfatmomo2004@gmail.com