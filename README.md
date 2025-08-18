# 📚 CollabStudy – Collaborative Study Platform

---

## 📸 Screenshot

![CollabStudy Screenshot](./src/assets/Screenshot%202025-08-10%20070900.png)

---

## 🌐 Live Demo

👉 [Visit CollabStudy Platform](https://collabstudy-platform-a12.web.app/)

---

## 🔥 Project Overview

CollabStudy is a full-stack collaborative educational platform designed to connect students, tutors, and administrators. It streamlines the process of scheduling study sessions, sharing learning resources, managing personal notes, and providing feedback through reviews. The platform supports role-based access and offers dashboards tailored to the specific needs of students, tutors, and admins to enhance collaboration and improve educational outcomes.

---

## 🚀 Core Features

- 🔒 **Secure Authentication**: Email/password and Google login using Firebase Authentication  
- 🎓 **Student Dashboard**: View booked sessions, manage personal notes, access tutor-uploaded materials  
- 🧑‍🏫 **Tutor Dashboard**: Create/manage study sessions and upload learning materials (images + Google Drive links)  
- 🛠️ **Admin Dashboard**: Manage users (assign roles), approve/reject tutor sessions, update/delete sessions  
- 💬 **Review System**: Students can leave session-based reviews and ratings with average rating display  
- 🔎 **Search & Filtering**: Find tutors and sessions easily with search and filter functionalities  
- 📈 **Real-time Session Status**: Automatic ongoing/closed status based on session dates  
- 🧾 **Pop-up Modals**: Smooth UI modals for updating sessions, materials, and user roles  
- 🎯 **Responsive UI**: Built with React, Tailwind CSS, and DaisyUI for a beautiful, mobile-friendly experience  
- 🧠 **Role-Based Access Control**: Secure JWT tokens with HTTP-only cookies protect routes and data  

---

## 🛠️ Technologies Used

- **Frontend:** React, React Router, Axios, Firebase Authentication, AOS, Tailwind CSS, DaisyUI  
- **Backend:** Node.js, Express.js, MongoDB, JWT (HTTP-only cookies)  
- **Hosting:** Firebase Hosting (Frontend), Vercel (Backend)  

---

## 🔐 Admin Credentials

- 👤 Username: mohin33.com  
- 🔑 Password: Mohin33

---

## 📦 Dependencies

```json
"dependencies": {
  "@tailwindcss/vite": "^4.1.11",
  "@tanstack/react-query": "^5.83.0",
  "aos": "^2.3.4",
  "axios": "^1.10.0",
  "daisyui": "^5.0.46",
  "firebase": "^12.0.0",
  "lottie-react": "^2.4.1",
  "lucide-react": "^0.525.0",
  "react": "^19.1.0",
  "react-dom": "^19.1.0",
  "react-fast-marquee": "^1.6.5",
  "react-hook-form": "^7.60.0",
  "react-icons": "^5.5.0",
  "react-responsive-carousel": "^3.2.23",
  "react-router": "^7.7.0",
  "react-toastify": "^11.0.5",
  "sweetalert2": "^11.22.2",
  "swiper": "^11.2.10",
  "tailwindcss": "^4.1.11"
}
```
---

## ⚙️ How to Run Locally

1. **Clone the repository:**

   ```bash
   git clone https://github.com/MUSHUBO/CollabStudy-Platform-A12-Client.git
   cd CollabStudy-Platform-A12-Client

2. **Setup Backend:**
   - cd backend
   - npm install

   *Create a .env file in the backend directory with your environment variables (MongoDB URI, JWT secret, Firebase config):*
   - MONGODB_URI=your_mongodb_connection_string
   - JWT_SECRET=your_jwt_secret_key

   *Start the backend server:*
   - npm run dev

3. Setup Frontend:
   - cd ../frontend
   - npm install

   Configure Firebase settings in your React app (e.g., in firebase.config.js).
   Start the React development server:
   - npm start

4. Access the app:
   - Open your browser and visit http://localhost:3000 to explore the platform.