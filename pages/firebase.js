import { initializeApp } from "firebase/app"
import { getAnalytics } from "firebase/analytics"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"; 
import React from 'react';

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

let app
let auth
let user

if (typeof window !== 'undefined') {
 app = initializeApp(firebaseConfig)
 const analytics = getAnalytics(app)
 auth = getAuth(app)
 user = getFirestore(app); // Инициализация Firestore
}

const FirebasePage = () => {
  return <h1>Пасхалка кек</h1>;
};

export default FirebasePage;
export { auth, user }
