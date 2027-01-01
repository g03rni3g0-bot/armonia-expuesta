import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAvuT-MF1KQ48L-faqGmoWe7KLocOCwmbo",
  authDomain: "armonia-expuesta-e34a2.firebaseapp.com",
  projectId: "armonia-expuesta-e34a2",
  storageBucket: "armonia-expuesta-e34a2.firebasestorage.app",
  messagingSenderId: "1046521501181",
  appId: "1:1046521501181:web:7b9804fae20a82b04bf594",
  measurementId: "G-TF7JSRM8PV"
};

// Prevent re-initializing the app during React Fast Refresh / hot reloads
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Analytics safely only on the client side
let analytics = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  });
}

export { app, analytics };
