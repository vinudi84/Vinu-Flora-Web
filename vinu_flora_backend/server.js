const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// MySQL sambandhathawaya
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'vinu_flora'
});

db.connect((err) => {
    if (err) {
        console.error('Database connection failed: ' + err.stack);
        return;
    }
    console.log('Database connected successfully!');
});

// 1. Products list eka ganna (GET)
app.get('/api/products', (req, res) => {
    const sql = "SELECT * FROM products";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// 2. Aluth malak ekathu karanna (POST)
app.post('/api/products', (req, res) => {
    const { name, price, image_path } = req.body;
    const sql = "INSERT INTO products (name, price, image_path) VALUES (?, ?, ?)";
    
    db.query(sql, [name, price, image_path], (err, result) => {
        if (err) {
            console.error('Error adding product:', err);
            return res.status(500).send(err);
        }
        res.status(201).send({ message: 'Product added successfully!', id: result.insertId });
    });
});

// 3. Product ekak delete karanna (DELETE)
app.delete('/api/products/:id', (req, res) => {
    const sql = "DELETE FROM products WHERE id = ?";
    db.query(sql, [req.params.id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send({ message: 'Deleted successfully' });
    });
});

// 4. Orders list eka ganna (GET) - Aluthin ekathu karapu ekak
app.get('/api/orders', (req, res) => {
    const sql = "SELECT * FROM orders";
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching orders:', err);
            return res.status(500).send(err);
        }
        res.json(results);
    });
});



app.listen(3000, () => {
    console.log('Server running on port 3000');
});