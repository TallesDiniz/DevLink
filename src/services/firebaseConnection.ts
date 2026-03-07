import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyAJiLRwdJZVrl-jnoI9LYl2O-UUiNG-RVQ",
  authDomain: "reactlinks-ce6b4.firebaseapp.com",
  projectId: "reactlinks-ce6b4",
  storageBucket: "reactlinks-ce6b4.firebasestorage.app",
  messagingSenderId: "539149709208",
  appId: "1:539149709208:web:d8434139d14f1e29a305ed"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db};