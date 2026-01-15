const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// simpan data di array
let formData = [];
let idCounter = 1;

// endpoint untuk simpan data form
app.post('/api/form', (req, res) => {
    const data = {
        id: idCounter++,
        ...req.body
    };
    formData.push(data);
    res.status(201).json({ 
        message: 'Data berhasil disimpan', 
        data: data 
    });
});

// endpoint untuk ambil semua data
app.get('/api/form', (req, res) => {
    const message = formData.length > 0 
        ? 'Data berhasil diambil' 
        : 'Data berhasil diambil, data kosong';
    
    res.json({ 
        message: message,
        total: formData.length,
        data: formData 
    });
});

// endpoint untuk ambil data by id
app.get('/api/form/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const data = formData.find(item => item.id === id);
    
    if (!data) {
        return res.status(404).json({ 
            message: 'Data tidak ditemukan' 
        });
    }
    
    res.json({ 
        message: 'Data ditemukan',
        data: data 
    });
});

// endpoint untuk delete data
app.delete('/api/form/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = formData.findIndex(item => item.id === id);
    
    if (index === -1) {
        return res.status(404).json({ 
            message: 'Data tidak ditemukan' 
        });
    }
    
    formData.splice(index, 1);
    res.json({ 
        message: 'Data berhasil dihapus' 
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
