let solicitudes = [];

let formulario = document.getElementById("formulario");
let entradaCodigo = document.getElementById("codigo");
let entradaNombre = document.getElementById("nombreEquipo");
let entradaTipo = document.getElementById("tipoEquipo");
let entradaHoras = document.getElementById("horas");
let entradaNivel = document.getElementById("nivel");

let filtroPrioridad = document.getElementById("filtroPrioridad");
let entradaBuscar = document.getElementById("codigoBuscar");
let botonBuscar = document.getElementById("buscar");
let botonMostrarTodas = document.getElementById("mostrarTodas");
let botonLimpiar = document.getElementById("limpiarRegistros");

let mensaje = document.getElementById("mensaje");
let resultadoBusqueda = document.getElementById("resultadoBusqueda");
let listaSolicitudes = document.getElementById("listaSolicitudes");
let mensajeLista = document.getElementById("mensajeLista");
let equiposRegistrados = document.getElementById("equiposRegistrados");

let totalSolicitudes = document.getElementById("totalSolicitudes");
let solicitudesAltas = document.getElementById("solicitudesAltas");
let totalHoras = document.getElementById("totalHoras");
let costoTotal = document.getElementById("costoTotal");

function calcularPrioridad(nivel) {
    if (nivel === 1 || nivel === 2) {
        return "Baja";
    } else if (nivel === 3) {
        return "Media";
    } else {
        return "Alta";
    }
}

function obtenerNombreTipo(tipo) {
    if (tipo === "E01") {
        return "Computador de escritorio";
    } else if (tipo === "E02") {
        return "Computador portátil";
    } else if (tipo === "E03") {
        return "Impresora";
    } else if (tipo === "E04") {
        return "Equipo de red";
    } else {
        return "Servidor";
    }
}

function obtenerTarifa(tipo) {
    if (tipo === "E01") {
        return 30000;
    } else if (tipo === "E02") {
        return 35000;
    } else if (tipo === "E03") {
        return 25000;
    } else if (tipo === "E04") {
        return 40000;
    } else {
        return 60000;
    }
}

function calcularCosto(horas, tarifa, prioridad) {
    let costo = horas * tarifa;

    if (prioridad === "Alta") {
        costo = costo * 1.15;
    }

    return costo;
}

function mostrarCosto(costo) {
    return "$" + costo.toLocaleString("es-CO");
}

function mostrarSolicitudes() {
    let contenido = "";
    let solicitudesMostrar = solicitudes;

    if (filtroPrioridad.value !== "Todas") {
        solicitudesMostrar = solicitudes.filter(function (solicitud) {
            return solicitud.prioridad === filtroPrioridad.value;
        });
    }

    for (let i = 0; i < solicitudesMostrar.length; i++) {
        let solicitud = solicitudesMostrar[i];
        let equipo = solicitud.nombreEquipo + " (" + obtenerNombreTipo(solicitud.tipoEquipo) + ")";

        contenido += "<tr>";
        contenido += "<td>" + solicitud.codigo + "</td>";
        contenido += "<td>" + equipo + "</td>";
        contenido += "<td>" + solicitud.horas + "</td>";
        contenido += "<td class='prioridad-" + solicitud.prioridad.toLowerCase() + "'>" + solicitud.prioridad + "</td>";
        contenido += "<td>" + mostrarCosto(solicitud.costoFinal) + "</td>";
        contenido += "</tr>";
    }

    listaSolicitudes.innerHTML = contenido;

    if (solicitudesMostrar.length === 0) {
        mensajeLista.textContent = "No hay solicitudes para mostrar.";
    } else {
        mensajeLista.textContent = "Solicitudes mostradas: " + solicitudesMostrar.length;
    }
}

function mostrarEquipos() {
    let nombres = solicitudes.map(function (solicitud) {
        return solicitud.nombreEquipo;
    });

    if (nombres.length === 0) {
        equiposRegistrados.textContent = "No hay equipos registrados.";
    } else {
        equiposRegistrados.textContent = nombres.join(", ");
    }
}

function actualizarIndicadores() {
    let cantidadAltas = 0;
    let horasAcumuladas = 0;
    let costoAcumulado = 0;

    for (let i = 0; i < solicitudes.length; i++) {
        if (solicitudes[i].prioridad === "Alta") {
            cantidadAltas = cantidadAltas + 1;
        }

        horasAcumuladas = horasAcumuladas + solicitudes[i].horas;
        costoAcumulado = costoAcumulado + solicitudes[i].costoFinal;
    }

    totalSolicitudes.textContent = "Solicitudes: " + solicitudes.length;
    solicitudesAltas.textContent = "Prioridad alta: " + cantidadAltas;
    totalHoras.textContent = "Horas estimadas: " + horasAcumuladas;
    costoTotal.textContent = "Costo total estimado: " + mostrarCosto(costoAcumulado);
}

function buscarSolicitud() {
    let codigo = entradaBuscar.value.trim();

    if (codigo === "") {
        resultadoBusqueda.textContent = "Escriba el código de la solicitud.";
        return;
    }

    let encontrada = solicitudes.find(function (solicitud) {
        return solicitud.codigo.toLowerCase() === codigo.toLowerCase();
    });

    if (encontrada === undefined) {
        resultadoBusqueda.textContent = "No existe una solicitud con ese código.";
    } else {
        resultadoBusqueda.textContent = "Código: " + encontrada.codigo +
            ", Equipo: " + encontrada.nombreEquipo +
            ", Tipo: " + obtenerNombreTipo(encontrada.tipoEquipo) +
            ", Horas: " + encontrada.horas +
            ", Nivel: " + encontrada.nivel +
            ", Prioridad: " + encontrada.prioridad +
            ", Costo final: " + mostrarCosto(encontrada.costoFinal);
    }
}

function registrarSolicitud(event) {
    event.preventDefault();

    let codigo = entradaCodigo.value.trim();
    let nombre = entradaNombre.value.trim();
    let tipo = entradaTipo.value;
    let horas = Number(entradaHoras.value);
    let nivel = Number(entradaNivel.value);

    if (codigo === "" || nombre === "" || tipo === "") {
        mensaje.textContent = "Debe llenar todos los campos.";
        return;
    }

    if (!Number.isInteger(horas) || horas <= 0) {
        mensaje.textContent = "Las horas deben ser un número entero mayor que cero.";
        return;
    }

    if (!Number.isInteger(nivel) || nivel < 1 || nivel > 5) {
        mensaje.textContent = "El nivel debe ser un número entero entre 1 y 5.";
        return;
    }

    let repetida = solicitudes.find(function (solicitud) {
        return solicitud.codigo.toLowerCase() === codigo.toLowerCase();
    });

    if (repetida !== undefined) {
        mensaje.textContent = "Ese código ya está registrado.";
        return;
    }

    let prioridad = calcularPrioridad(nivel);
    let tarifa = obtenerTarifa(tipo);
    let costo = calcularCosto(horas, tarifa, prioridad);

    let solicitud = {
        codigo: codigo,
        nombreEquipo: nombre,
        tipoEquipo: tipo,
        horas: horas,
        nivel: nivel,
        prioridad: prioridad,
        costoFinal: costo
    };

    solicitudes.push(solicitud);

    formulario.reset();
    mensaje.textContent = "Solicitud registrada.";
    resultadoBusqueda.textContent = "";

    mostrarSolicitudes();
    mostrarEquipos();
    actualizarIndicadores();
}

function mostrarTodas() {
    filtroPrioridad.value = "Todas";
    entradaBuscar.value = "";
    resultadoBusqueda.textContent = "";
    mostrarSolicitudes();
}

function limpiarRegistros() {
    solicitudes.splice(0, solicitudes.length);
    formulario.reset();
    filtroPrioridad.value = "Todas";
    entradaBuscar.value = "";
    mensaje.textContent = "Se limpiaron los registros.";
    resultadoBusqueda.textContent = "";

    mostrarSolicitudes();
    mostrarEquipos();
    actualizarIndicadores();
}

formulario.addEventListener("submit", registrarSolicitud);
filtroPrioridad.addEventListener("change", mostrarSolicitudes);
botonBuscar.addEventListener("click", buscarSolicitud);
botonMostrarTodas.addEventListener("click", mostrarTodas);
botonLimpiar.addEventListener("click", limpiarRegistros);

mostrarSolicitudes();
mostrarEquipos();
actualizarIndicadores();
