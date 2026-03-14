/ Fitur Nomor 2: Social Login (Google & Facebook), kita akan menggunakan layanan Firebase Authentication yang sangat efisien untuk menangani OAuth.
//Alurnya: Frontend menangani proses popup login, kemudian mengirimkan token atau data user ke Backend Express untuk sinkronisasi database (Firestore).
//________________________________________
//1. Konfigurasi Firebase Provider
//Tambahkan konfigurasi provider di file firebase.js Anda.
//JavaScript
// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, FacebookAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {

  apiKey: "AIzaSyAkdN-QCtN8vj-LRKgdNbxkOGAcSl-ygEk",

  authDomain: "properti-10c5d.firebaseapp.com",

  projectId: "properti-10c5d",

  storageBucket: "properti-10c5d.firebasestorage.app",

  messagingSenderId: "708120490837",

  appId: "1:708120490837:web:cd72c73edc9a0a31f835dc",

  measurementId: "G-Q4ZF1KWZYR"


};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Inisialisasi Provider
export const googleProvider = new GoogleAuthProvider();
export const facebookProvider = new FacebookAuthProvider();