# Task 1 - Backend API

Server pakai Node.js Express.

## Cara Jalankan

```bash
npm install
node server.js
```

Server jalan di http://localhost:3000

## Endpoints

POST   /api/form     - Simpan data
GET    /api/form     - Ambil semua data
GET    /api/form/:id - Get data by id
DELETE /api/form/:id - Delete data

## Testing dengan Postman

### 1. POST /api/form
Request body:
```json
{
    "name": "Budi",
    "email": "inibudi@email.com",
    "message": "Test"
}
```

Response (201 Created):
```json
{
    "message": "Data berhasil disimpan",
    "data": {
        "id": 1,
        "name": "Budi",
        "email": "inibudi@email.com",
        "message": "Test"
    }
}
```

### 2. GET /api/form
Response (200 OK):
```json
{
    "message": "Data berhasil diambil",
    "total": 2,
    "data": [...]
}
```

### 3. GET /api/form/1
Response (200 OK):
```json
{
    "message": "Data ditemukan",
    "data": { "id": 1, ... }
}
```

### 4. DELETE /api/form/1
Response (200 OK):
```json
{
    "message": "Data berhasil dihapus"
}
```

Data disimpan di array (in-memory), jadi hilang kalau server restart.
