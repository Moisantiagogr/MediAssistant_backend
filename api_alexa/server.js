const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
// Add this before your routes
app.use((req, res, next) => {
    console.log('Request URL:', req.url);
    console.log('Request Method:', req.method);
    console.log('Request Params:', req.params);
    next();
});
// Add this temporary test route to medicamento.routes.js

const usuariosRoutes = require('./routes/usuario.routes');
const medicamentosRoutes = require('./routes/medicamento.routes');

app.use('/api/usuarios', usuariosRoutes);
app.use('/api/medicamentos', medicamentosRoutes);

PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});
// In server.js, add this before your routes
