// Referencia al contenedor de salida
const salida = document.getElementById("salida");

// Función para escribir mensajes en pantalla
function mostrarMensaje(texto, tipo = "ok") {
    const p = document.createElement("p");
    p.textContent = texto;
    p.className = tipo;
    salida.appendChild(p);
}

// ================================
// FUNCIÓN 1: VALIDAR NÚMERO
// ================================
function validar_numero(callback) {
    let dato = prompt("Ingrese un número:");

    if (!isNaN(dato) && dato !== "") {
        callback(true, Number(dato));
    } else {
        callback(false, null);
    }
}

// Callback para validar número
function mensaje_validacion(esCorrecto, numero) {
    if (esCorrecto) {
        mostrarMensaje("Correcto: ingresó un número válido");

        calcular_y_avisar_despues(numero, mensaje_sumatoria_impares);
        calcular_y_avisar_dependiendo(
            numero,
            mensaje_sumatorias_ok,
            mensaje_sumatorias_error
        );
    } else {
        mostrarMensaje(
            "Error: Usted ingresó caracteres incorrectos",
            "error"
        );
    }
}

// ================================
// FUNCIÓN 2: SUMATORIA IMPARES + TIMEOUT
// ================================
function calcular_y_avisar_despues(numero, callback) {
    let sumaImpares = 0;

    for (let i = 1; i <= numero; i++) {
        if (i % 2 !== 0) {
            sumaImpares += i;
        }
    }

    setTimeout(() => {
        callback(sumaImpares);
    }, 5000);
}

// Callback de la función 2
function mensaje_sumatoria_impares(resultado) {
    mostrarMensaje(
        `El valor de la sumatoria de impares es ${resultado}. 
Este resultado se obtuvo hace 5 segundos`
    );
}

// ================================
// FUNCIÓN 3: SUMATORIAS SUCESIVAS
// ================================
function calcular_y_avisar_dependiendo(numero, callback, callback_error) {
    let total = 0;

    for (let i = 1; i <= numero; i++) {
        total += (i * (i + 1)) / 2;
    }

    if (total < 1000) {
        callback(total);
    } else {
        callback_error(total);
    }
}

// Callback OK
function mensaje_sumatorias_ok(resultado) {
    mostrarMensaje(
        `Las sumatorias sucesivas del número es ${resultado}`
    );
}

// Callback ERROR
function mensaje_sumatorias_error(resultado) {
    mostrarMensaje(
        `El número sobrepasa el objetivo de la función.
Resultado obtenido: ${resultado}`,
        "error"
    );
}
