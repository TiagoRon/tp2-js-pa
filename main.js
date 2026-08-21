function sumar(a, b) {
    return a + b;
}

console.log(sumar(5, 3));
console.log(sumar(10, 20));
console.log(sumar(7, 8));


function multiplicar(a, b) {
    return a * b;
}

console.log(multiplicar(5, 3));
console.log(multiplicar(10, 4));
console.log(multiplicar(7, 6));


function saludar(nombre = "Invitado") {
    return "Hola, " + nombre;
}

console.log(saludar("Tiago"));
console.log(saludar());


function crearPersona(nombre, edad) {
    return {
        nombre: nombre,
        edad: edad
    };
}

const persona1 = crearPersona("Juan", 25);
const persona2 = crearPersona("María", 30);

console.log(persona1);
console.log(persona2);


function actualizarEdad(persona, nuevaEdad) {
    persona.edad = nuevaEdad;
}

const persona3 = {
    nombre: "Carlos",
    edad: 20
};

console.log(persona3);

actualizarEdad(persona3, 25);

console.log(persona3);


function factorial(numero) {
    if (numero === 0 || numero === 1) {
        return 1;
    }

    return numero * factorial(numero - 1);
}

console.log(factorial(5));
console.log(factorial(6));
console.log(factorial(7));


function despedir() {
    function adios() {
        return "Adiós, hasta luego.";
    }

    return adios();
}

console.log(despedir());


function procesarArray(array, funcion) {
    const resultado = [];

    for (let elemento of array) {
        resultado.push(funcion(elemento));
    }

    return resultado;
}

function multiplicarPorDos(numero) {
    return numero * 2;
}

const numeros = [1, 2, 3, 4, 5];

const numerosMultiplicados = procesarArray(numeros, multiplicarPorDos);

console.log(numerosMultiplicados);