//2. Frontend: Komponen Login Sosial (React.js)
//Kita akan membuat fungsi yang memicu popup login dan mengirimkan data ke backend agar user terdaftar di tabel profil kita.
//JavaScript
// SocialLogin.js
import React from 'react';
import { auth, googleProvider, facebookProvider } from './firebase';
import { signInWithPopup } from 'firebase/auth';
import axios from 'axios';

const SocialLogin = () => {
  
  const handleSocialLogin = async (provider) => {
    try {
      // 1. Trigger Popup Firebase
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // 2. Sinkronisasi dengan Backend Express
      // Kita kirim data sebagai 'pembeli' secara default untuk social login
      await axios.post('http://localhost:5000/api/register-profile', {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        role: 'pembeli', // Default role untuk login sosial
        phoneNumber: user.phoneNumber || '',
        photoURL: user.photoURL
      });

      alert(`Selamat datang, ${user.displayName}!`);
    } catch (error) {
      console.error("Social Login Error:", error.message);
      alert("Gagal login: " + error.message);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
      <button 
        onClick={() => handleSocialLogin(googleProvider)}
        style={{ backgroundColor: '#DB4437', color: 'white', padding: '10px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
      >
        Login dengan Google
      </button>

      <button 
        onClick={() => handleSocialLogin(facebookProvider)}
        style={{ backgroundColor: '#4267B2', color: 'white', padding: '10px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
      >
        Login dengan Facebook
      </button>
    </div>
  );
};

export default SocialLogin;