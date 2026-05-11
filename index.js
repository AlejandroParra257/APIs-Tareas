const express = require('express');
const app = express();
const PORT = 3000;

app.get('/api/prueba', (req, res) => {
    res.json({
        mensaje: "Hola, este es mi servidor Express",
        materia: "APIs",
        estatus: "Funcionando correctamente"
    });
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});