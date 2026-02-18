const obtenerDato = require('./Dato');

function ejecutarCallback(callback) {
    const resultado = obtenerDato();
    callback(resultado);
}

ejecutarCallback((mensaje) => {
    console.log(mensaje);
});
console.log("Cambio hecho en la rama alejo");


