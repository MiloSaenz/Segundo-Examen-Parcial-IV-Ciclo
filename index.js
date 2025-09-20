// Cargar las variables de entorno desde un archivo .env para configurar el entorno de la aplicación
require('dotenv').config();
const express = require('express');
const app = express();
const path = require('path');

// Configurar Express para procesar datos
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '/src/views/'));

// Importar y usar las rutas principales definidas en main.routes.js
const mainRouter = require('./src/routes/main.routes.js');
app.use(mainRouter);
app.use('/habitacion27', require('./src/routes/habitacion27.router.js'));

// Iniciar el servidor en el puerto definido
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));