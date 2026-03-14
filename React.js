//3. Frontend (React.js)
//Komponen formulir registrasi yang memungkinkan user memilih peran mereka.
//JavaScript
// Register.js
import React, { useState } from 'react';
import { auth } from './firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    role: 'pembeli', // Default role
    phone: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      // 1. Registrasi ke Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        formData.email, 
        formData.password
      );
      const user = userCredential.user;

      // 2. Kirim data ke Backend Express untuk simpan role di Firestore
      await axios.post('http://localhost:5000/api/register-profile', {
        uid: user.uid,
        email: formData.email,
        displayName: formData.fullName,
        role: formData.role,
        phoneNumber: formData.phone
      });

      alert("Registrasi Berhasil sebagai " + formData.role);
    } catch (error) {
      console.error("Error:", error.message);
      alert("Gagal registrasi: " + error.message);
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', padding: '20px' }}>
      <h2>Daftar Akun Rumah123</h2>
      <form onSubmit={handleRegister}>
        <input name="fullName" placeholder="Nama Lengkap" onChange={handleChange} required /><br/>
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required /><br/>
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required /><br/>
        <input name="phone" placeholder="Nomor WhatsApp" onChange={handleChange} required /><br/>
        
        <label>Daftar Sebagai:</label>
        <select name="role" onChange={handleChange} value={formData.role}>
          <option value="pembeli">Pembeli / Pencari Properti</option>
          <option value="agen">Agen Independen</option>
          <option value="developer">Developer (Pengembang)</option>
        </select>
        
        <button type="submit" style={{ marginTop: '10px', width: '100%' }}>
          Daftar Sekarang
        </button>
      </form>
    </div>
  );
};

export default Register;