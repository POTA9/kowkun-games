import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";

// Скрываем страницу, пока идёт проверка входа
document.documentElement.style.visibility = 'hidden';

const firebaseConfig = {
  apiKey: "AIzaSyD90NTsd6knRycxFbpvyNWBPpD7XD5Ih70",
  authDomain: "gaim-42aa5.firebaseapp.com",
  databaseURL: "https://gaim-42aa5-default-rtdb.firebaseio.com",
  projectId: "gaim-42aa5",
  storageBucket: "gaim-42aa5.appspot.com",
  messagingSenderId: "1036683439508",
  appId: "1:1036683439508:web:b329b1257c9c89b3cef381",
  measurementId: "G-5EE0W6HVJP"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

onAuthStateChanged(auth, (user) => {
  if (!user) {
    // Если используешь basePath (например /kowkun-games), укажи '/kowkun-games/auth'
    window.location.replace('./auth');
  } else {
    document.documentElement.style.visibility = '';
  }
});