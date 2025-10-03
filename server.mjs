//Es el punto de entrada de la aplicación Express.

import express from 'express'; //Conecta las rutas con los controladores.
import {
    obtenerSuperheroePorIdController,
    buscarSuperheroesPorAtributoController,
    obtenerSuperheroesMayoresDe30Controller
} from './controllers/superheroesController.mjs';

const app = express();
const PORT = 3005;

app.get('/', (req, res)=>{res.send("Pagina home")});
app.get('/superheroes/id/:id', obtenerSuperheroePorIdController);
app.get('/superheroes/atributo/:atributo/:valor', buscarSuperheroesPorAtributoController);
app.get('/superheroes/edad/mayorA30', obtenerSuperheroesMayoresDe30Controller);

app.listen(PORT, ()=>{console.log(`Servidor online: http://localhost:${PORT}`);}); //Se encarga de levantar el servidor en el puerto