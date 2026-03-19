const express = require('express');
const app = express();
const db = require('./db');

app.use(express.json());

// --- ESTA RUTA CREARÁ LAS TABLAS AUTOMÁTICAMENTE ---
app.get('/api/setup', async (req, res) => {
    try {
        await db.query(`CREATE TABLE IF NOT EXISTS unidades_medida (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(50), sigla VARCHAR(10))`);
        await db.query(`CREATE TABLE IF NOT EXISTS conceptos (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(100))`);
        await db.query(`CREATE TABLE IF NOT EXISTS destinos (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(100))`);
        await db.query(`CREATE TABLE IF NOT EXISTS productos (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(100), stock INT DEFAULT 0)`);
        res.send("✅ ¡Tablas creadas con éxito en Aiven!");
    } catch (err) {
        res.status(500).send("❌ Error al crear tablas: " + err.message);
    }
});

// --- TUS RUTAS NORMALES ---
app.get('/api/:tabla', async (req, res) => {
    const { tabla } = req.params;
    const tBD = (tabla === 'unidades') ? 'unidades_medida' : tabla;
    try {
        const [rows] = await db.query(`SELECT * FROM ${tBD}`);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/:tabla', async (req, res) => {
    const { tabla } = req.params;
    const tBD = (tabla === 'unidades') ? 'unidades_medida' : tabla;
    const { nombre, sigla, stock } = req.body;
    try {
        if (tBD === 'unidades_medida') await db.query('INSERT INTO unidades_medida (nombre, sigla) VALUES (?, ?)', [nombre, sigla]);
        else if (tBD === 'productos') await db.query('INSERT INTO productos (nombre, stock) VALUES (?, ?)', [nombre, stock || 0]);
        else await db.query(`INSERT INTO ${tBD} (nombre) VALUES (?)`, [nombre]);
        res.status(201).json({ message: 'Guardado' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = app;