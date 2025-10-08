//No debería preocuparse por cómo se guardan los datos (eso es del Repository).
//Su trabajo es aplicar reglas, validaciones y transformaciones a los datos que obtiene del repositorio antes de devolverlos al controlador.
// Utiliza el repositorio de superhéroes para acceder a los datos.

import SuperheroesRepository from '../repository/superheroesRepository.mjs'; //El service nunca accede directamente al archivo, siempre usa el repository.

const repository = new SuperheroesRepository();

export function obtenerSuperheroePorId(id){
    const superheroes = repository.obtenerTodos();
    return superheroes.find(hero => hero.id === id);
};

export function buscarSuperheroesPorAtributo(atributo, valor){
    const superheroes = repository.obtenerTodos();
    return superheroes.filter(hero => String(hero[atributo]).toLowerCase().includes(valor.toLowerCase()));
};

export function obtenerSuperheroesMayoresDe30() {
    const superheroes = repository.obtenerTodos();

    return superheroes.filter(hero => 
        hero.edad > 30 &&                     //  mayores de 30 años
        hero.planeta?.toLowerCase() === 'tierra' &&   //  del planeta Tierra
        Array.isArray(hero.poderes) && hero.poderes.length >= 2  // al menos 2 poderes
    );
}
