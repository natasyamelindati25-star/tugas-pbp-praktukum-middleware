const express = require('express');
const app = express();
const PORT = 3000;

// Import middleware
const logging = require('./middleware/logging');
const validasiBuku = require('./middleware/validasiBuku');
const auth = require('./middleware/auth');

// Middleware bawaan untuk membaca body JSON
app.use(express.json());

// Praktikum 1: Daftarkan logging middleware secara global
app.use(logging);

// Data dummy sesuai atribut entitas buku pada ERD
let dataBuku = [{
    id_buku: 1,
    id_kategori: 1,
    judul: "Laskar Pelangi",
    pengarang: "Andrea Hirata",
    penerbit: "Bentang Pustaka",
    tahun_terbit: 2005,
    stok: 10
}];

// Endpoint GET: Menampilkan semua buku
app.get('/buku', (req, res) => {
    res.json({
        message: "Berhasil mengambil data buku",
        data: dataBuku
    });
});

// Praktikum 2: Endpoint POST dengan middleware validasiBuku
app.post('/buku', validasiBuku, (req, res) => {
    const { id_kategori, judul, pengarang, penerbit, tahun_terbit, stok } = req.body;

    const bukuBaru = {
        id_buku: dataBuku.length + 1,
        id_kategori: id_kategori || 1,
        judul,
        pengarang,
        penerbit: penerbit || "-",
        tahun_terbit: tahun_terbit || new Date().getFullYear(),
        stok
    };

    dataBuku.push(bukuBaru);

    res.status(201).json({
        message: "Buku berhasil ditambahkan",
        data: bukuBaru
    });
});

// Praktikum 3: Endpoint DELETE dengan middleware auth
app.delete('/buku/:id', auth, (req, res) => {
    const id = parseInt(req.params.id);
    const index = dataBuku.findIndex(b => b.id_buku === id);

    if (index === -1) {
        return res.status(404).json({
            message: `Buku dengan ID ${id} tidak ditemukan`
        });
    }

    const terhapus = dataBuku.splice(index, 1);

    res.json({
        message: `Buku dengan ID ${id} berhasil dihapus`,
        data: terhapus[0]
    });
});

// Jalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});