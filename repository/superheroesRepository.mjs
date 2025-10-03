//Es la capa de acceso a datos.Es la implementación concreta de la abstracción.
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import SuperheroesDataSource from './superheroesDataSource.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default class SuperheroesFileRepository extends SuperheroesDataSource {
    constructor(){
        super();
        this.filePath = path.join(__dirname, '../superheroes.txt'); //Se comunica con el archivo físico
    };

    obtenerTodos(){
        const data = fs.readFileSync(this.filePath, 'utf-8'); //lee los datos desde un archivo usando fs.readFileSync.
        return JSON.parse(data);
    };
};