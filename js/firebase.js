/* USE Network – Digital Repository
   Firebase connection (Phase 0).

   The values below identify the Firebase project. They are NOT secret: every
   Firebase web app ships them to the browser. What protects the data is the
   security rules in firestore.rules (locked by default) and, later, App Check.

   Loaded as a module: <script type="module" src="js/firebase.js"></script>.
   Other scripts can use window.USE.firebase once the "firebase-ready" event fires.
   Pages do not read or write data through Firebase yet; that starts in Phase 1. */

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyDQ5GjsS6bOv42UX9WN_N7sBZlfORw9MrE",
  authDomain: "digital-repository-43abc.firebaseapp.com",
  projectId: "digital-repository-43abc",
  storageBucket: "digital-repository-43abc.firebasestorage.app",
  messagingSenderId: "833135045680",
  appId: "1:833135045680:web:f0cf456111edca40dc91f5",
  measurementId: "G-1VNJCXV1NS"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// Make Firebase available to the existing non-module scripts (js/core.js etc.).
const USE = (window.USE = window.USE || {});
USE.firebase = { app, auth, db, googleProvider, currentUser: null };

onAuthStateChanged(auth, (user) => {
  USE.firebase.currentUser = user;
  document.dispatchEvent(new CustomEvent("authchange", { detail: user }));
});

document.dispatchEvent(new CustomEvent("firebase-ready"));
