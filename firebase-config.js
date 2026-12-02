// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore,
  enableIndexedDbPersistence,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAf_xZqLYkNnRu_COeIWXzEN8HAu20NWII",
  authDomain: "kkv-autobus-testy.firebaseapp.com",
  projectId: "kkv-autobus-testy",
  storageBucket: "kkv-autobus-testy.firebasestorage.app",
  messagingSenderId: "601529960849",
  appId: "1:601529960849:web:719efa2e4da0983a303230",
  measurementId: "G-JSXMV7CW7C",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

enableIndexedDbPersistence(db).catch(() => {});

onAuthStateChanged(auth, (user) => {
  if (!user) signInAnonymously(auth);
});

window.firebase = { auth, db };
