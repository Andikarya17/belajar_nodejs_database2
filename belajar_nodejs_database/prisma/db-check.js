import mysql from 'mysql2';

// Konfigurasi koneksi
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'justachillguy17',
  database: 'database_prisma',
  port: 3307
});

// Cek koneksi
connection.connect((err) => {
  if (err) {
    console.error('❌ Koneksi MySQL GAGAL');
    console.error(err.message);
    return;
  }

  console.log('✅ Koneksi MySQL BERHASIL');
});

// Tutup koneksi
connection.end();