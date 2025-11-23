// Librería de acceso a datos
// NodeJS nos permite trabajar con ficheros usando promesas a través de fs.promises
import { promises as fs } from 'fs';

// Ruta del fichero donde se almacenan los datos de los usuarios
let ficheroDatos = "./datos.json";

// Función para cambiar la ruta del fichero 
function cambiarFicheroDatos(nombre) {
    ficheroDatos = nombre;
}

// Función que devuelve una promesa con el array de gastos de un usuario
function obtenerGastosUsuario(usuario) {
    return fs.readFile(ficheroDatos) // Leemos el fichero de datos
        .then(datosJson => {
            let datos = JSON.parse(datosJson); // Convertimos JSON a objeto

            // Devolvemos el array de gastos del usuario
            return datos[usuario];
        });
}

// Función que añade un gasto al usuario y actualiza el fichero
function anyadirGastoUsuario(usuario, gasto) {
    return fs.readFile(ficheroDatos) // Leemos el fichero de datos
        .then(datosJson => {
            let datos = JSON.parse(datosJson); // Convertimos JSON a objeto

            // Si el usuario no existe, creamos un array vacío
            if (!datos[usuario]) {
                datos[usuario] = [];
            }

            // Añadimos el nuevo gasto al array del usuario
            datos[usuario].push(gasto);

            // Guardamos los cambios en el fichero
            return fs.writeFile(ficheroDatos, JSON.stringify(datos));
        });
}

// Función que actualiza un gasto existente de un usuario
function actualizarGastoUsuario(usuario, gastoId, nuevosDatos) {
    return fs.readFile(ficheroDatos) // Leemos el fichero
        .then(datosJson => {
            let datos = JSON.parse(datosJson); // Convertimos JSON a objeto

            // Comprobamos que el usuario existe
            if (!datos[usuario]) {
                return Promise.reject(new Error("Usuario no encontrado"));
            }

            // Buscamos el índice del gasto por su ID
            let indice = datos[usuario].findIndex(g => g.id === gastoId);

            // Si no existe el gasto, devolvemos error
            if (indice === -1) {
                return Promise.reject(new Error("Gasto no encontrado"));
            }

            // Reemplazamos el gasto existente por los nuevos datos
            datos[usuario][indice] = nuevosDatos;

            // Guardamos los cambios en el fichero
            return fs.writeFile(ficheroDatos, JSON.stringify(datos));
        });
}

// Función que elimina un gasto de un usuario
function borrarGastoUsuario(usuario, gastoId) {
    return fs.readFile(ficheroDatos) // Leemos el fichero
        .then(datosJson => {
            let datos = JSON.parse(datosJson); // Convertimos JSON a objeto

            // Comprobamos que el usuario existe
            if (!datos[usuario]) {
                return Promise.reject(new Error("Usuario no encontrado"));
            }

            // Buscamos el índice del gasto por su ID
            let indice = datos[usuario].findIndex(g => g.id === gastoId);

            // Si no existe el gasto, devolvemos error
            if (indice === -1) {
                return Promise.reject(new Error("Gasto no encontrado"));
            }

            // Eliminamos el gasto del array
            datos[usuario].splice(indice, 1);

            // Guardamos los cambios en el fichero
            return fs.writeFile(ficheroDatos, JSON.stringify(datos));
        });
}

// Exportamos las funciones 
export {
    obtenerGastosUsuario,
    anyadirGastoUsuario,
    actualizarGastoUsuario,
    borrarGastoUsuario,
    cambiarFicheroDatos
};
