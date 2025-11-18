# 🌿 GreenNest - Indoor Plant Care & Store
# live link: https://greennest-arghya.netlify.app/


## 📋 Project Overview

**GreenNest** is a modern web application built for indoor plant enthusiasts. Users can explore various indoor plants, purchase them, and consult with experts about plant care. Built with React, Vite, Tailwind CSS, and Firebase, this fully responsive application offers a seamless user experience with a beautiful green-themed interface.

---

## 🔗 Important Links

- **🌐 Live Website**: [https://greennest-arghya.netlify.app](https://greennest-arghya.netlify.app)
- **📂 GitHub Repository**: [Repository URL]
- **📧 Support Email**: support@greennest.com

---

## 🚀 Main Technologies

<table>
  <tr>
    <td align="center" width="150">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="50" height="50" alt="React"/>
      <br><b>React 19</b>
    </td>
    <td align="center" width="150">
      <img src="https://vitejs.dev/logo.svg" width="50" height="50" alt="Vite"/>
      <br><b>Vite</b>
    </td>
    <td align="center" width="150">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" width="50" height="50" alt="Tailwind"/>
      <br><b>Tailwind CSS</b>
    </td>
    <td align="center" width="150">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" width="50" height="50" alt="Firebase"/>
      <br><b>Firebase</b>
    </td>
  </tr>
</table>

### Technology Stack:
- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS, DaisyUI
- **Authentication**: Firebase Authentication
- **Routing**: React Router DOM v7
- **Icons**: React Icons
- **Animations**: Swiper.js
- **Notifications**: React Toastify

---

## ✨ Key Features

### 🔐 Authentication & Security
- ✅ Email/Password authentication
- ✅ Google OAuth integration
- ✅ Password reset functionality
- ✅ Protected routes for secure access
- ✅ Password strength validation

### 🌱 Plant Management
- ✅ Browse curated collection of indoor plants
- ✅ Search and filter functionality
- ✅ Sort by rating, price, or name
- ✅ Detailed plant information pages
- ✅ Plant care tips and guidelines

### 👤 User Features
- ✅ User profile management
- ✅ Update account information
- ✅ Consultation booking system
- ✅ Account statistics dashboard

### 🎨 Design & UX
- ✅ Fully responsive mobile-first design
- ✅ Smooth animations and transitions
- ✅ Interactive hero slider
- ✅ Toast notifications for user feedback
- ✅ Modern green-themed UI

### 📱 Pages
- 🏠 Home - Hero slider, featured plants, expert team
- 🌿 Plants Catalog - Browse all plants with filters
- 📄 Plant Details - Detailed information and consultation
- 👤 User Profile - Manage account settings
- 🔐 Login/Signup - Secure authentication
- 🔑 Forgot Password - Password recovery

---

## 📦 Dependencies

### Core Dependencies
```json
{
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "react-router-dom": "^7.1.1",
  "firebase": "^11.1.0"
}
```

### UI & Styling
```json
{
  "tailwindcss": "^3.4.17",
  "daisyui": "^4.12.14",
  "react-icons": "^5.4.0",
  "swiper": "^11.1.15",
  "react-toastify": "^11.0.2"
}
```

### Development Tools
```json
{
  "vite": "^6.0.5",
  "@vitejs/plugin-react": "^4.3.4",
  "eslint": "^9.17.0",
  "autoprefixer": "^10.4.20",
  "postcss": "^8.4.49"
}
```

---

## 💻 Local Setup Guide

### Prerequisites
You must have the following software installed on your system:
- Node.js (v16 or higher)
- npm or yarn package manager
- A Firebase account

### Step-by-Step Installation

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd GreenNest
```

#### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

#### 3. Firebase Setup

**A. Go to Firebase Console:**
- Visit [Firebase Console](https://console.firebase.google.com/)
- Create a new project
- Register your app as a Web App

**B. Enable Authentication:**
- Go to the Authentication section
- Navigate to Sign-in method
- Enable Email/Password and Google providers

**C. Copy Firebase Configuration:**
- Copy the Firebase config from Project Settings

#### 4. Setup Environment Variables

Create a `.env.local` file in the project root directory:

```bash
# Create .env.local file
touch .env.local
```

Add the following configuration (replace with your Firebase config):

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

#### 5. Start Development Server
```bash
npm run dev
# or
yarn dev
```

#### 6. Open in Browser
Open [http://localhost:5173](http://localhost:5173) in your browser

---

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint for code checking |

---




## 🎨 Design Features

- **Green Theme**: Nature-inspired green color scheme
- **Responsive Layout**: Mobile-first design approach
- **Smooth Animations**: Swiper sliders and hover effects
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Toast Notifications**: User feedback for all actions

---

## 🔐 Security Features

- ✅ Protected routes for authenticated users
- ✅ Firebase security rules
- ✅ Input validation and sanitization
- ✅ Secure password requirements
- ✅ CSRF protection
- ✅ Environment variables for sensitive data

---

## 🤝 Contributing

We welcome all kinds of contributions! To contribute:

1. Fork this repository
2. Create a Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📞 Support

For support, please contact:
- 📧 Email: support@greennest.com
- 🐛 Issues: Create an issue in the GitHub Issues section

---

## 📝 License

This project is licensed under the MIT License.

---



---

<div align="center">
  Made with 💚 by the GreenNest team
  
  ⭐ Star this repository if you find it helpful!
</div>