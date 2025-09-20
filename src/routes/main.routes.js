const express = require('express');
const router = express.Router();
const path = require('path');

// Ruta principal que sirve el archivo index.html estático desde la carpeta public
router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../../public/index.html'));
});

module.exports = router;