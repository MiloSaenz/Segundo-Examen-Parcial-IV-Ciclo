// Arreglo que simula una base de datos en memoria para almacenar las habitaciones
const habitaciones = [
    { id: 1, noHabitacion: 101 },
    { id: 2, noHabitacion: 102 },
    { id: 3, noHabitacion: 103 },
];

// Muestra la lista de todas las habitaciones, renderizando la vista index27.ejs
const index = (req, res) => {
    res.render('habitacion27/index27', { habitaciones });
};

// Muestra los detalles de una habitación específica según su ID, renderizando la vista show27.ejs
const show = (req, res) => {
    const { id } = req.params;
    const habitacion = habitaciones.find(habitacion => habitacion.id == id);
    if (!habitacion) {
        return res.status(404).send('Habitación no encontrada');
    }
    res.render('habitacion27/show27', { habitacion });
};

// Renderiza el formulario para crear una nueva habitación (create27.ejs), pasando error como null
const create = (req, res) => {
    res.render('habitacion27/create27', { error: null });
};

// Procesa el formulario de creación, valida los datos y agrega una nueva habitación al arreglo
const store = (req, res) => {
    const { noHabitacion } = req.body || {};
    // Valida que el número de habitación sea un número entero positivo
    if (!noHabitacion || isNaN(noHabitacion) || noHabitacion <= 0) {
        return res.status(422).render('habitacion27/create27', { error: 'Número de habitación es requerido y debe ser un número positivo' });
    }

    // Crea una nueva habitación con un ID incremental y el número de habitación proporcionado
    const nuevaHabitacion = {
        id: habitaciones.length ? habitaciones[habitaciones.length - 1].id + 1 : 1,
        noHabitacion: parseInt(noHabitacion)
    };
    habitaciones.push(nuevaHabitacion);

    // Redirige a la lista de habitaciones tras agregar la nueva habitación
    res.redirect('/habitacion27');
};

module.exports = {
    index,
    show,
    create,
    store
};