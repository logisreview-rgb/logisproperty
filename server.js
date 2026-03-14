//2. Backend (Express.js)
//Backend berfungsi untuk melakukan validasi tambahan atau menjalankan logic bisnis setelah user berhasil terdaftar di Firebase.
//JavaScript
// server.js
const express = require('express');
const admin = require('firebase-admin');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Inisialisasi Firebase Admin SDK
const serviceAccount = require("./serviceAccountKey.json");
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

// Endpoint untuk menyimpan metadata user setelah registrasi di frontend

app.post('/api/register-profile', async (req, res) => {
  const { uid, email, displayName, role, phoneNumber, photoURL } = req.body;

  try {
    const userRef = db.collection('users').doc(uid);
    
    // Gunakan { merge: true } agar data lama tidak terhapus jika user sudah terdaftar
    await userRef.set({
      email,
      displayName,
      role: role || 'pembeli',
      phoneNumber: phoneNumber || '',
      photoURL: photoURL || '',
      lastLogin: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    }, { merge: true });

    res.status(200).send({ message: "Data user berhasil disinkronisasi" });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});
_____