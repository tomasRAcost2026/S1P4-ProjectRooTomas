// Define los métodos que cualquier fuente de datos debe implementar (ejemplo: obtenerTodos()).

export default class SuperheroesDataSource {
    obtenerTodos(){                                                             //Metodo abstracto para obtener todos los superheroes
        throw new Error("Este metodo debe ser implementado por la subclase");
    };
};

//Es la parte del software encargada de guardar y recuperar los datos de forma que el resto de la aplicación no tenga que preocuparse de cómo o dónde se guardan.