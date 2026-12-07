PROYECTO FINAL DE CURSO
Sistema web de seguimiento de mantenimiento
Programación con JavaScript - ADSO - CTMA


APRENDICES

1. Nombre completo: Daniel Alejandro Patiño Jaramillo.
2. Nombre completo: Daniel Martinez.

DESCRIPCIÓN DEL PROYECTO

El proyecto permite registrar y consultar solicitudes de mantenimiento de equipos.

Primero se ingresan el código de la solicitud, el nombre del equipo, el tipo de equipo, las horas y el nivel de afectación.

Al registrar, JavaScript revisa los datos, determina la prioridad y calcula el costo. Después guarda la solicitud como un objeto dentro del array solicitudes.

La página muestra las solicitudes, los nombres de los equipos y un resumen general. También permite buscar por código, filtrar por prioridad y limpiar los registros.


FUNCIONES DEL PROYECTO

- Registrar solicitudes de mantenimiento.
- Revisar los campos y los datos ingresados.
- Evitar códigos repetidos.
- Determinar la prioridad baja, media o alta.
- Calcular el costo del mantenimiento.
- Mostrar las solicitudes registradas.
- Mostrar los nombres de los equipos mediante map().
- Filtrar por prioridad mediante filter().
- Buscar una solicitud mediante find().
- Mostrar la cantidad de solicitudes, las horas y el costo total.
- Limpiar todos los registros.


ARCHIVOS

index.html: contiene los campos, los botones, la tabla y los espacios para mostrar resultados.
css/estilos.css: contiene la presentación de la página.
js/app.js: contiene el array, las funciones, los cálculos y los eventos.


ORDEN DE USO

1. Abrir index.html en el navegador.
2. Escribir los datos de una solicitud.
3. Presionar Registrar solicitud.
4. Consultar la tabla y los indicadores.
5. Utilizar el filtro o buscar una solicitud por código.
6. Presionar Mostrar todas para volver a ver todos los registros.
7. Presionar Limpiar registros para iniciar nuevamente.


DATOS PARA HACER LA PRUEBA

Código: M001. Equipo: Portátil oficina. Tipo: E02. Horas: 2. Nivel: 4.
Código: M002. Equipo: Impresora recepción. Tipo: E03. Horas: 3. Nivel: 3.
Código: M003. Equipo: Router principal. Tipo: E04. Horas: 1. Nivel: 5.
Código: M004. Equipo: Computador sala. Tipo: E01. Horas: 2. Nivel: 1.
Código: M005. Equipo: Servidor central. Tipo: E05. Horas: 4. Nivel: 4.


RESULTADOS ESPERADOS

Total de solicitudes: 5
Solicitudes de prioridad alta: 3
Total de horas: 12
Costo total: $537.500


NOTA

Los registros se guardan en el array mientras se usa la página. Al recargar la página se inicia nuevamente sin registros.
