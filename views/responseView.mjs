//Es la capa de presentación.
export function renderizarSuperheroe(superheroe){
    return JSON.stringify(superheroe, null, 2);
};

export function renderizarListaSuperheroes(superheroes){
    return JSON.stringify(superheroes, null, 2);
};

//La vista es responsable de formatear los datos en un formato adecuado, en este caso, JSON
//la vista se encarga de darle forma a la salida antes de mandarla al cliente (Postman, navegador, etc.)
//No toma decisiones de lógica de negocio (eso es del service).
//No accede a datos (eso es del repository).
//Solo se preocupa de cómo mostrar la información.