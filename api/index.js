const express = require('express');
const app = express();
const db = require('./db'); // Importa tu conexión

app.use(express.json());

// Obtener unidades
app.get('/api/unidades', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM unidades_medida');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Guardar unidad
app.post('/api/unidades', async (req, res) => {
    const { nombre, sigla } = req.body;
    try {
        await db.query('INSERT INTO unidades_medida (nombre, sigla) VALUES (?, ?)', [nombre, sigla]);
        res.status(201).json({ message: 'Unidad guardada' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = app;