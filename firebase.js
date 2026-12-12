import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDP98D_Gm-9tvFHmlyLkCpY9rBsqGtOszk",
  authDomain: "secret-santa-79003.firebaseapp.com",
  projectId: "secret-santa-79003",
  storageBucket: "secret-santa-79003.firebasestorage.app",
  messagingSenderId: "35168257840",
  appId: "1:35168257840:web:a7515911072917ffbf6af5"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
