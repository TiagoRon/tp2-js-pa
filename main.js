const libro = {
    titulo: "El Principito",
    autor: "Antoine de Saint-Exupéry",
    añoDePublicacion: 1943
};

console.log(libro.titulo);
console.log(libro.autor);
console.log(libro.añoDePublicacion);


const estudiante = {
    nombre: "Juan Pérez",
    edad: 22,
    direccion: {
        calle: "San Martín 123",
        ciudad: "Gualeguaychú",
        pais: "Argentina"
    }
};

console.log(
    estudiante.direccion.calle + ", " +
    estudiante.direccion.ciudad + ", " +
    estudiante.direccion.pais
);


libro.descripcion = function () {
    return "El libro " + this.titulo + " fue escrito por " + this.autor;
};

console.log(libro.descripcion());


const producto = {
    nombre: "Teclado",
    precio: 50000,
    disponible: true
};

for (let propiedad in producto) {
    console.log(propiedad + ":", producto[propiedad]);
}


producto.precio = 60000;

console.log(producto);


function tienePropiedad(objeto, propiedad) {
    return Object.hasOwn(objeto, propiedad);
}

console.log(tienePropiedad(producto, "precio"));
console.log(tienePropiedad(producto, "marca"));


console.log(producto);

delete producto.disponible;

console.log(producto);


const persona1 = {
    nombre: "Carlos",
    edad: 25
};

const persona2 = {
    ciudad: "Paraná",
    pais: "Argentina"
};

const personaCombinada = Object.assign({}, persona1, persona2);

console.log(personaCombinada);


const estudianteCopia = JSON.parse(JSON.stringify(estudiante));

estudianteCopia.nombre = "Pedro López";
estudianteCopia.direccion.ciudad = "Paraná";

console.log(estudiante);
console.log(estudianteCopia);


Object.defineProperty(libro, "añoDePublicacion", {
    get: function () {
        return this._añoDePublicacion;
    },
    set: function (nuevoAño) {
        this._añoDePublicacion = nuevoAño;
    }
});

libro.añoDePublicacion = 1943;

console.log(libro.añoDePublicacion);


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

const persona3 = crearPersona("Juan", 25);

console.log(persona3);


function actualizarEdad(persona, nuevaEdad) {
    persona.edad = nuevaEdad;
}

actualizarEdad(persona3, 30);

console.log(persona3);


function factorial(numero) {
    if (numero === 0 || numero === 1) {
        return 1;
    }

    return numero * factorial(numero - 1);
}

console.log(factorial(5));


function despedir() {
    function adios() {
        return "Adiós, hasta luego";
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

console.log(procesarArray(numeros, multiplicarPorDos));


function crearMultiplicador(x) {
    return function (numero) {
        return numero * x;
    };
}

const multiplicarPorTres = crearMultiplicador(3);

console.log(multiplicarPorTres(5));
console.log(multiplicarPorTres(10));


const sumarAnonima = function (a, b) {
    return a + b;
};

console.log(sumarAnonima(10, 5));


async function obtenerUsuarios() {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");
    const usuarios = await respuesta.json();

    console.log(usuarios);

    return usuarios;
}


async function imprimirNombresDeUsuarios() {
    const usuarios = await obtenerUsuarios();

    const nombres = usuarios.map(function (usuario) {
        return usuario.name;
    });

    console.log(nombres);
}


function autenticarUsuario(credenciales) {
    const usuarioPredefinido = {
        usuario: "admin",
        contraseña: "1234"
    };

    return (
        credenciales.usuario === usuarioPredefinido.usuario &&
        credenciales.contraseña === usuarioPredefinido.contraseña
    );
}

console.log(
    autenticarUsuario({
        usuario: "admin",
        contraseña: "1234"
    })
);

console.log(
    autenticarUsuario({
        usuario: "admin",
        contraseña: "0000"
    })
);


function mapearUsuarios(usuarios) {
    return usuarios.map(function (usuario) {
        return {
            nombre: usuario.name,
            email: usuario.email
        };
    });
}


function validarFormulario(formulario) {
    return (
        formulario.nombre !== undefined &&
        formulario.nombre.trim() !== "" &&
        formulario.email !== undefined &&
        formulario.email.trim() !== "" &&
        formulario.password !== undefined &&
        formulario.password.trim() !== ""
    );
}

console.log(
    validarFormulario({
        nombre: "Tiago",
        email: "tiago@email.com",
        password: "123456"
    })
);


function obtenerPagina(datos, numeroPagina) {
    const elementosPorPagina = 5;
    const inicio = (numeroPagina - 1) * elementosPorPagina;
    const fin = inicio + elementosPorPagina;

    return datos.slice(inicio, fin);
}

const datos = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

console.log(obtenerPagina(datos, 2));


async function enviarDatos(data) {
    const respuesta = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }
    );

    const resultado = await respuesta.json();

    console.log(resultado);

    return resultado;
}


function buscarUsuarioPorEmail(usuarios, email) {
    return usuarios.find(function (usuario) {
        return usuario.email === email;
    });
}

const usuariosEjemplo = [
    {
        nombre: "Juan",
        email: "juan@email.com"
    },
    {
        nombre: "María",
        email: "maria@email.com"
    }
];

console.log(
    buscarUsuarioPorEmail(usuariosEjemplo, "maria@email.com")
);


function generarToken(usuario) {
    const datos = JSON.stringify({
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email
    });

    return btoa(datos);
}

console.log(
    generarToken({
        id: 1,
        nombre: "Juan",
        email: "juan@email.com"
    })
);


function actualizarUsuario(usuario, cambios) {
    return Object.assign({}, usuario, cambios);
}

const usuarioOriginal = {
    nombre: "Juan",
    edad: 25,
    email: "juan@email.com"
};

const usuarioActualizado = actualizarUsuario(
    usuarioOriginal,
    {
        edad: 26,
        ciudad: "Gualeguaychú"
    }
);

console.log(usuarioActualizado);


const frutas = ["manzana", "banana", "pera"];

frutas.push("naranja");

console.log(frutas);

frutas.pop();

console.log(frutas);


const matriz = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

console.log(matriz[1][1]);


for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}


function elevarAlCuadrado(array) {
    return array.map(function (numero) {
        return numero * numero;
    });
}

console.log(
    elevarAlCuadrado([1, 2, 3, 4, 5])
);


function filtrarMayoresDe(array, valor) {
    return array.filter(function (numero) {
        return numero > valor;
    });
}

console.log(
    filtrarMayoresDe([2, 5, 8, 10, 15], 7)
);


function sumarElementos(array) {
    return array.reduce(function (total, numero) {
        return total + numero;
    }, 0);
}

console.log(
    sumarElementos([1, 2, 3, 4, 5])
);


const numeros2 = [3, 7, 12, 5, 9];

console.log(
    numeros2.some(function (numero) {
        return numero > 10;
    })
);


const numeros3 = [2, 5, 8, 10, 15];

console.log(
    numeros3.every(function (numero) {
        return numero > 0;
    })
);


const personas = [
    {
        nombre: "Juan",
        edad: 25
    },
    {
        nombre: "María",
        edad: 32
    },
    {
        nombre: "Carlos",
        edad: 28
    },
    {
        nombre: "Lucía",
        edad: 35
    }
];

const personaMayorDe30 = personas.find(function (persona) {
    return persona.edad > 30;
});

console.log(personaMayorDe30);


const palabras = [
    "pera",
    "manzana",
    "banana",
    "naranja",
    "uva"
];

palabras.sort();

console.log(palabras);
