const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Data sementara (array)
let products = [
  { id: 1, name: 'Laptop Asus', price: 9000000 },
  { id: 2, name: 'Keyboard Logitech', price: 350000 },
];

// ✅ READ - Menampilkan semua produk
app.get('/api/products', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'List semua produk',
    data: products
  });
});

// ✅ READ by ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) {
    return res.status(404).json({ status: 'error', message: 'Produk tidak ditemukan' });
  }
  res.status(200).json({ status: 'success', data: product });
});

// ✅ CREATE - Tambah produk baru
app.post('/api/products', (req, res) => {
  const newProduct = {
    id: products.length + 1,
    name: req.body.name,
    price: req.body.price,
  };
  products.push(newProduct);
  res.status(201).json({ status: 'success', message: 'Produk berhasil ditambah', data: newProduct });
});

// ✅ UPDATE - Ubah produk
app.put('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) {
    return res.status(404).json({ status: 'error', message: 'Produk tidak ditemukan' });
  }
  product.name = req.body.name;
  product.price = req.body.price;
  res.status(200).json({ status: 'success', message: 'Produk berhasil diupdate', data: product });
});

// ✅ DELETE - Hapus produk
app.delete('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id == req.params.id);
  if (index === -1) {
    return res.status(404).json({ status: 'error', message: 'Produk tidak ditemukan' });
  }
  products.splice(index, 1);
  res.status(200).json({ status: 'success', message: 'Produk berhasil dihapus' });
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
