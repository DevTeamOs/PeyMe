// Punto de entrada del API.

// Solo debe arrancar el servidor HTTP con lo que entrega la composition root

// (src/composition), donde se conectan los puertos con sus adaptadores.

export {};



import "./config/env.js";



async function main() {

try {

} finally {

}

}



main().catch((err) => {

console.error("Error ejecutando main:", err);

process.exit(1);

});