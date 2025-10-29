window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script321 = function()
{
  // CÓDIGO DE CAPTURA - Sergio Sarmiento 3057778896

console.log(" Módulo de Integración (Método URL) ");
console.log("-------------------------------------------");
console.log("Iniciando captura de parámetros...");

var player = GetPlayer();

// Función para leer un parámetro específico de la URL (sin cambios)
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    var results = regex.exec(window.location.search);
    return results === null ? "" : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// 1. Leer directamente los parámetros

var courseId = getUrlParameter('id_curso');
var userId = getUrlParameter('id_user');
var fullName = getUrlParameter('name');

// -----------------------------

console.log("Valores encontrados en la URL:");
console.log(" -> id_curso:", courseId || "No encontrado");
console.log(" -> id_user:", userId || "No encontrado");
console.log(" -> name:", fullName || "No encontrado");

alert(`Valores encontrados en la URL:
 -> id_curso: ${courseId || "No encontrado"}
 -> id_user: ${userId || "No encontrado"}
 -> name: ${fullName || "No encontrado"}`);
 
// 2. Guardar los valores en las variables
player.SetVar("id_curso_moodle", courseId);
player.SetVar("id_user_moodle", userId);
player.SetVar("nombre_usuario_moodle", fullName);

console.log("-------------------------------------------");
console.log(" Captura Finalizada. Valores guardados: ");
console.log(" -> id_curso_moodle:", player.GetVar("id_curso_moodle"));
console.log(" -> id_user_moodle:", player.GetVar("id_user_moodle"));
console.log(" -> nombre_usuario_moodle:", player.GetVar("nombre_usuario_moodle"));
console.log("-------------------------------------------");
}

window.Script322 = function()
{
  // CÓDIGO DE CAPTURA - Sergio Sarmiento 3057778896

console.log(" Módulo de Integración (Método URL) ");
console.log("-------------------------------------------");
console.log("Iniciando captura de parámetros...");

var player = GetPlayer();

// Función para leer un parámetro específico de la URL (sin cambios)
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    var results = regex.exec(window.location.search);
    return results === null ? "" : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// 1. Leer directamente los parámetros

var courseId = getUrlParameter('id_curso');
var userId = getUrlParameter('id_user');
var fullName = getUrlParameter('name');

// -----------------------------

console.log("Valores encontrados en la URL:");
console.log(" -> id_curso:", courseId || "No encontrado");
console.log(" -> id_user:", userId || "No encontrado");
console.log(" -> name:", fullName || "No encontrado");

// 2. Guardar los valores en las variables
player.SetVar("id_curso_moodle", courseId);
player.SetVar("id_user_moodle", userId);
player.SetVar("nombre_usuario_moodle", fullName);

console.log("-------------------------------------------");
console.log(" Captura Finalizada. Valores guardados: ");
console.log(" -> id_curso_moodle:", player.GetVar("id_curso_moodle"));
console.log(" -> id_user_moodle:", player.GetVar("id_user_moodle"));
console.log(" -> nombre_usuario_moodle:", player.GetVar("nombre_usuario_moodle"));
console.log("-------------------------------------------");
}

window.Script323 = function()
{
  // --- 1. OBTENER VARIABLES (Sin cambios) ---
var player = GetPlayer();
var nombreCompleto = player.GetVar("txt1");
var enfoqueCuantitativo = player.GetVar("1a");
var enfoqueCualitativo = player.GetVar("1b");
var enfoqueMixto = player.GetVar("1c");
var revisionSistematica = player.GetVar("2a");
var experimental = player.GetVar("2b");
var narrativo = player.GetVar("2c");
var investigacionAccion = player.GetVar("2d");
var triangulacion = player.GetVar("2e");
var otroDiseno = player.GetVar("txt2");
var articuloRevision = player.GetVar("3a");
var articuloOriginal = player.GetVar("3b");
var obraTransmedia = player.GetVar("3c");
var otroProducto = player.GetVar("txt3");
var rutaMotivacion = player.GetVar("txt4");

// --- 2. COLORES Y FUENTES ---
var primaryColor = "#003a28";
var secondaryColor = "#79c000";
var fontFamily = "Arial, sans-serif";

// --- 3. LÓGICA MEJORADA PARA CONSTRUIR EL HTML ---

// Función de ayuda para crear un item de lista si la variable es verdadera
function crearItem(variable, texto) {
    if (variable) {
        return `<li>${texto}</li>`;
    }
    return "";
}

// Función de ayuda para el campo "Otro"
function crearItemOtro(variable, etiqueta) {
    if (variable && variable.trim() !== "") {
        return `<li>${etiqueta}: <span class="variable-data">${variable}</span></li>`;
    }
    return "";
}

// Construir las listas
var enfoques = `<ul>
    ${crearItem(enfoqueCuantitativo, "Cuantitativo")}
    ${crearItem(enfoqueCualitativo, "Cualitativo")}
    ${crearItem(enfoqueMixto, "Mixto")}
</ul>`;

var disenos = `<ul>
    ${crearItem(revisionSistematica, "Revisión sistemática")}
    ${crearItem(experimental, "Experimental / cuasiexperimental")}
    ${crearItem(narrativo, "Narrativo")}
    ${crearItem(investigacionAccion, "Investigación-acción")}
    ${crearItem(triangulacion, "Triangulación concurrente")}
    ${crearItemOtro(otroDiseno, "Otro")}
</ul>`;

var productos = `<ul>
    ${crearItem(articuloRevision, "Artículo de revisión (monografía o revisión sistemática)")}
    ${crearItem(articuloOriginal, "Artículo original (proyecto aplicado, tecnológico o experimental)")}
    ${crearItem(obraTransmedia, "Obra de creación transmedia (producto con enfoque participativo o creativo)")}
    ${crearItemOtro(otroProducto, "Otro")}
</ul>`;


// --- 4. GENERAR EL CONTENIDO HTML MEJORADO ---
var contenido_html = `
<html>
<head>
    <meta charset="UTF-8">
    <title>Tu Ruta, Tu Decisión - ${nombreCompleto}</title>
    <style>
        body { 
            font-family: ${fontFamily}; 
            color: #333; 
            line-height: 1.6; 
            margin: 0 auto;
            padding: 20px;
            max-width: 800px; /* Mejora la legibilidad */
        }
        h1 { 
            color: ${primaryColor}; 
            text-align: center; 
            border-bottom: 3px solid ${secondaryColor}; 
            padding-bottom: 10px; 
            margin-bottom: 30px;
        }
        h2 { 
            color: ${primaryColor}; 
            margin-top: 0; 
            border-bottom: 1px solid #eee;
            padding-bottom: 5px;
        }
        /* Estilo de Tarjeta para las secciones */
        .section-card {
            background: #f9f9f9;
            border: 1px solid #ddd;
            border-radius: 8px; /* Bordes redondeados */
            margin-bottom: 25px;
            padding: 20px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.05); /* Sombra sutil */
        }
        .user-info {
            font-size: 1.1em;
            margin-bottom: 20px;
        }
        /* Estilo de lista mejorado */
        ul {
            list-style: none;
            padding-left: 0;
            margin-top: 10px;
        }
        li {
            position: relative;
            padding-left: 30px; /* Espacio para el check */
            margin-bottom: 8px;
            font-size: 1.05em;
        }
        /* Checkmark con pseudo-elemento para alineación perfecta */
        li::before {
            content: '✅';
            color: ${secondaryColor};
            position: absolute;
            left: 0;
            top: 0;
        }
        .variable-data { 
            font-style: italic; 
            color: #111;
            font-weight: bold;
        }
        .motivation-text {
            font-style: italic;
            color: #333;
            background: #f0f0f0;
            padding: 15px;
            border-left: 4px solid ${secondaryColor};
            border-radius: 4px;
        }
        
        /* Estilos para Imprimir (para el Guardar como PDF) */
        @media print {
            body {
                padding: 0;
                box-shadow: none;
            }
            .section-card {
                box-shadow: none;
                border: 1px solid #666;
                padding: 15px;
                page-break-inside: avoid; /* Evita que las tarjetas se corten entre páginas */
            }
            h1, h2 {
                color: #000 !important; /* Color negro para impresión */
            }
        }
    </style>
</head>
<body>
    <h1>Tu ruta, tu decisión</h1>
    
    <div class="user-info">
        <strong>Nombre Completo:</strong> <span class="variable-data">${nombreCompleto}</span>
    </div>
    
    <div class="section-card">
        <h2>1. Enfoque metodológico que utilizaré:</h2>
        ${enfoques}
    </div>

    <div class="section-card">
        <h2>2. Diseño de investigación sugerido:</h2>
        ${disenos}
    </div>

    <div class="section-card">
        <h2>3. Tipo de producto que quiero construir:</h2>
        ${productos}
    </div>

    <div class="section-card">
        <h2>4. ¿Por qué eliges esta ruta?</h2>
        <p class="motivation-text">${rutaMotivacion || "No se proporcionó una motivación."}</p>
    </div>
    
</body>
</html>
`;

// --- 5. ALTERNATIVA: FORZAR DESCARGA (Menos recomendado) ---

// Crear un nombre de archivo más limpio y personalizado
var nombre_limpio = nombreCompleto.replace(/[^a-zA-Z0-9 ]/g, '').replace(/ /g, '_');
var nombre_archivo = `Ruta_Decision_${nombre_limpio}.doc`;

var blob = new Blob([contenido_html], { type: 'text/html' });
var link = document.createElement('a');

link.href = window.URL.createObjectURL(blob);
link.download = nombre_archivo;
document.body.appendChild(link);
link.click();
document.body.removeChild(link);
window.URL.revokeObjectURL(link.href);
}

window.Script324 = function()
{
  // CÓDIGO PARA ENVIAR TIPO DE INVESTIGACIÓN Y ENFOQUE

console.log("Preparando envío de datos (tipo y enfoque)...");
var player = GetPlayer();

// 1. LEER LOS DATOS DE MOODLE YA GUARDADOS EN LAS VARIABLES DE STORYLINE
var idCurso = player.GetVar("id_curso_moodle");
var idUser = player.GetVar("id_user_moodle");
var userName = player.GetVar("nombre_usuario_moodle");

// --- 2. VALIDACIÓN SILENCIOSA (¡AQUÍ ESTÁ EL CAMBIO!) ---
// Si no hay IDs, registra un aviso en la consola y detente.
// No se muestra ningún 'alert' al usuario.
if (idCurso === "" || idUser === "") {
    console.warn("Intento de envío sin IDs de Moodle. (Probable acceso fuera de la plataforma). Operación cancelada.");
    return; // Detiene la ejecución silenciosamente
}
// ----------------------------------------------------

// 3. Obtener las variables de los campos de texto de esta pantalla
var tipoInvestigacion = player.GetVar("txt5");
var enfoqueMetodologico = player.GetVar("txt6");

// 4. Construir el cuerpo de la solicitud POST
var apiUrl = "https://virtual.ucundinamarca.edu.co/apps/api-formulario-recursos/public/api/v1/formularios";
var datosFormulario = {
    // Identificadores Obligatorios
    "id_curso_moodle": idCurso,
    "id_user_moodle": idUser,
    "name_user_moodle": userName,

    // Campos que se van a actualizar en esta pantalla
    "tipo_investigacion": tipoInvestigacion,
    "enfoque_metodologico": enfoqueMetodologico
};

console.log("Datos que se enviarán a la API:", datosFormulario);

// 5. Realizar la solicitud POST (fetch)
fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosFormulario)
})
.then(response => {
    if (!response.ok) throw new Error('Error del servidor: ' + response.status);
    return response.json();
})
.then(data => {
    console.log("Datos actualizados con éxito. Respuesta:", data);
})
.catch(error => {
    console.error("Error al actualizar el formulario:", error);
    alert("Error al guardar: " + error.message);
});
}

window.Script325 = function()
{
  // CÓDIGO PARA ENVIAR IMPACTOS

console.log("Preparando envío de datos (impactos)...");
var player = GetPlayer();

// 1. LEER LOS DATOS DE MOODLE YA GUARDADOS EN LAS VARIABLES DE STORYLINE
var idCurso = player.GetVar("id_curso_moodle");
var idUser = player.GetVar("id_user_moodle");
var userName = player.GetVar("nombre_usuario_moodle");

// --- 2. VALIDACIÓN SILENCIOSA (¡AQUÍ ESTÁ EL CAMBIO!) ---
// Si no hay IDs, registra un aviso en la consola y detente.
if (idCurso === "" || idUser === "") {
    console.warn("Intento de envío sin IDs de Moodle. (Probable acceso fuera de la plataforma). Operación cancelada.");
    return; // Detiene la ejecución silenciosamente
}
// ----------------------------------------------------

// 3. Obtener las variables de los campos de texto de esta pantalla
var impactoEconomico = player.GetVar("txt10");
var impactoSocial = player.GetVar("txt11");
var impactoAcademico = player.GetVar("txt12");

// 4. Construir el cuerpo de la solicitud POST
var apiUrl = "https://virtual.ucundinamarca.edu.co/apps/api-formulario-recursos/public/api/v1/formularios";
var datosFormulario = {
    // Identificadores ObligatorIOS
    "id_curso_moodle": idCurso,
    "id_user_moodle": idUser,
    "name_user_moodle": userName,

    // Campos que se van a actualizar en esta pantalla
    "impacto_economico": impactoEconomico,
    "impacto_social": impactoSocial,
    "impacto_academico": impactoAcademico
};

console.log("Datos que se enviarán a la API:", datosFormulario);

// 5. Realizar la solicitud POST (fetch)
fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosFormulario)
})
.then(response => {
    if (!response.ok) throw new Error('Error del servidor: ' + response.status);
    return response.json();
})
.then(data => {
    console.log("Datos de impacto actualizados con éxito. Respuesta:", data);

})
.catch(error => {
    console.error("Error al actualizar el formulario:", error);
    // Mantenemos esta alerta, ya que es un error real del servidor o de red.
    alert("Error al guardar: "An error occurred while saving: " + error.message);
});
}

window.Script326 = function()
{
  // CÓDIGO PARA ENVIAR MÉTODOS, POBLACIÓN Y CRONOGRAMA

console.log("Preparando envío de datos (métodos, población, cronograma)...");
var player = GetPlayer();

// 1. LEER LOS DATOS DE MOODLE YA GUARDADOS EN LAS VARIABLES DE STORYLINE
var idCurso = player.GetVar("id_curso_moodle");
var idUser = player.GetVar("id_user_moodle");
var userName = player.GetVar("nombre_usuario_moodle");

// --- 2. VALIDACIÓN SILENCIOSA (¡AQUÍ ESTÁ EL CAMBIO!) ---
// Si no hay IDs, registra un aviso en la consola y detente.
if (idCurso === "" || idUser === "") {
    console.warn("Intento de envío sin IDs de Moodle. (Probable acceso fuera de la plataforma). Operación cancelada.");
    return; // Detiene la ejecución silenciosamente
}
// ----------------------------------------------------

// 3. Obtener las variables de los campos de texto de esta pantalla
var metodosInstrumentos = player.GetVar("txt7");
var poblacionMuestra = player.GetVar("txt8");
var cronogramaPreliminar = player.GetVar("txt9");

// 4. Construir el cuerpo de la solicitud POST
var apiUrl = "https://virtual.ucundinamarca.edu.co/apps/api-formulario-recursos/public/api/v1/formularios";
var datosFormulario = {
    // Identificadores Obligatorios
    "id_curso_moodle": idCurso,
    "id_user_moodle": idUser,
    "name_user_moodle": userName,

    // Campos que se van a actualizar en esta pantalla
    "metodos_instrumentos": metodosInstrumentos,
    "poblacion_muestra": poblacionMuestra,
    "cronograma_preliminar": cronogramaPreliminar
};

console.log("Datos que se enviarán a la API:", datosFormulario);

// 5. Realizar la solicitud POST (fetch)
fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosFormulario)
})
.then(response => {
    if (!response.ok) throw new Error('Error del servidor: 's + response.status);
    return response.json();
})
.then(data => {
    console.log("Datos actualizados con éxito. Respuesta:", data);
})
.catch(error => {
    console.error("Error al actualizar el formulario:", error);
    alert("Error al guardar: " + error.message);
});
}

window.Script327 = function()
{
  // CÓDIGO PARA ENVIAR CONCLUSIONES, INTRODUCCIÓN Y RESUMEN

console.log("Preparando envío de datos (conclusiones, intro, resumen)...");
var player = GetPlayer();

// 1. LEER LOS DATOS DE MOODLE YA GUARDADOS EN LAS VARIABLES DE STORYLINE
var idCurso = player.GetVar("id_curso_moodle");
var idUser = player.GetVar("id_user_moodle");
var userName = player.GetVar("nombre_usuario_moodle");

// --- 2. VALIDACIÓN SILENCIOSA (¡AQUÍ ESTÁ EL CAMBIO!) ---
if (idCurso === "" || idUser === "") {
    console.warn("Intento de envío sin IDs de Moodle. (Probable acceso fuera de la plataforma). Operación cancelada.");
    return; // Detiene la ejecución silenciosamente
}
// ----------------------------------------------------

// 3. Obtener las variables de los campos de texto de esta pantalla
var conclusionesPreliminares = player.GetVar("txt13");
var introduccion = player.GetVar("txt14");
var resumen = player.GetVar("txt15");

// 4. Construir el cuerpo de la solicitud POST
var apiUrl = "https://virtual.ucundinamarca.edu.co/apps/api-formulario-recursos/public/api/v1/formularios";
var datosFormulario = {
    // Identificadores Obligatorios
    "id_curso_moodle": idCurso,
    "id_user_moodle": idUser,
    "name_user_moodle": userName,

    // Campos que se van a actualizar en esta pantalla
    "conclusiones_preliminares": conclusionesPreliminares,
    "introduccion": introduccion,
    "resumen": resumen
};

console.log("Datos que se enviarán a la API:", datosFormulario);

// 5. Realizar la solicitud POST (fetch)
fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosFormulario)
})
.then(response => {
    if (!response.ok) throw new Error('Error del servidor: ' + response.status);
    return response.json();
})
.then(data => {
    console.log("Datos actualizados con éxito. Respuesta:", data);
})
.catch(error => {
    console.error("Error al actualizar el formulario:", error);
    // Mantenemos esta alerta, ya que es un error real del servidor o de red.
    alert("Error al guardar: " + error.message);
});
}

window.Script328 = function()
{
  // CÓDIGO PARA ENVIAR REFERENCIAS, TEMA Y AUTORES

console.log("Preparando envío de datos finales...");
var player = GetPlayer();

// 1. LEER LOS DATOS DE MOODLE YA GUARDADOS EN LAS VARIABLES
var idCurso = player.GetVar("id_curso_moodle");
var idUser = player.GetVar("id_user_moodle");
var userName = player.GetVar("nombre_usuario_moodle");

// --- 2. VALIDACIÓN SILENCIOSA (¡AQUÍ ESTÁ EL CAMBIO!) ---
// Si no hay IDs, registra un aviso en la consola y detente.
if (idCurso === "" || idUser === "") {
    console.warn("Intento de envío sin IDs de Moodle. (Probable acceso fuera de la plataforma). Operación cancelada.");
    return; // Detiene la ejecución silenciosamente
}
// ----------------------------------------------------

// 3. Obtener las variables de los campos de texto de esta pantalla
var referenciasFinales = player.GetVar("txt16");
var temaAnteproyecto = player.GetVar("txt17");
var autores = player.GetVar("txt18");

// 4. Construir el cuerpo de la solicitud POST
var apiUrl = "https://virtual.ucundinamarca.edu.co/apps/api-formulario-recursos/public/api/v1/formularios";
var datosFormulario = {
    // Identificadores Obligatorios
    "id_curso_moodle": idCurso,
    "id_user_moodle": idUser,
    "name_user_moodle": userName,

    // Campos que se van a actualizar en esta pantalla
    "referencias_finales": referenciasFinales,
    "tema_anteproyecto": temaAnteproyecto,
    "autores": autores
};

console.log("Datos que se enviarán a la API:", datosFormulario);

// 5. Realizar la solicitud POST (fetch)
fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosFormulario)
})
.then(response => {
    if (!response.ok) throw new Error('Error del servidor: ' + response.status);
    return response.json();
})
.then(data => {
    console.log("Datos finales enviados con éxito. Respuesta:", data);
})
.catch(error => {
    console.error("Error al actualizar el formulario:", error);
    // Mantenemos esta alerta, ya que es un error real del servidor o de red.
    alert("Error al guardar: " + error.message);
});
}

window.Script329 = function()
{
  // CÓDIGO PARA ENVIAR PROGRAMA, FACULTAD Y FECHA

// --- Función de ayuda para validar el formato YYYY-MM-DD ---
// ¡Esta función es excelente y la conservamos!
function validarFormatoFecha(fecha) {
    var regex = /^\d{4}-\d{2}-\d{2}$/;
    if (!regex.test(fecha)) return false;
    
    var partes = fecha.split('-');
    var d = new Date(partes[0], partes[1] - 1, partes[2]);
    return d.getFullYear() == partes[0] && (d.getMonth() + 1) == partes[1] && d.getDate() == partes[2];
}
// ----------------------------------------------------------------

console.log("Preparando envío de datos (programa, facultad, fecha)...");
var player = GetPlayer();

// 1. LEER LOS DATOS DE MOODLE YA GUARDADOS EN LAS VARIABLES DE STORYLINE
var idCurso = player.GetVar("id_curso_moodle");
var idUser = player.GetVar("id_user_moodle");
var userName = player.GetVar("nombre_usuario_moodle");

// --- 2. VALIDACIÓN SILENCIOSA (¡AQUÍ ESTÁ EL CAMBIO!) ---
// Si no hay IDs, registra un aviso en la consola y detente.
if (idCurso === "" || idUser === "") {
    console.warn("Intento de envío sin IDs de Moodle. (Probable acceso fuera de la plataforma). Operación cancelada.");
    return; // Detiene la ejecución silenciosamente
}
// ----------------------------------------------------

// 3. Obtener las variables de los campos de texto de esta pantalla
var programaAcademico = player.GetVar("txt19");
var facultad = player.GetVar("txt20");
var fecha = player.GetVar("txt21");

// 4. VALIDACIÓN DE FECHA (Mantenemos esta alerta, es útil para el usuario)
if (!validarFormatoFecha(fecha)) {
    alert("ERROR DE FORMATO:\n\nLa fecha debe estar en formato AAAA-MM-DD.\n\nEjemplo: 2025-10-23.");
    return; // Detiene la ejecución si el formato es incorrecto
}

// 5. Construir el cuerpo de la solicitud POST
var apiUrl = "https://virtual.ucundinamarca.edu.co/apps/api-formulario-recursos/public/api/v1/formularios";
var datosFormulario = {
    "id_curso_moodle": idCurso,
    "id_user_moodle": idUser,
    "name_user_moodle": userName,
    "programa_academico": programaAcademico,
    "facultad": facultad,
    "fecha": fecha
};

console.log("Datos que se enviarán a la API:", datosFormulario);

// 6. Realizar la solicitud POST (fetch)
fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosFormulario)
})
.then(response => {
    if (!response.ok) throw new Error('Error del servidor: ' + response.status);
    return response.json();
})
.then(data => {
    console.log("Datos actualizados con éxito. Respuesta:", data);
})
.catch(error => {
    console.error("Error al actualizar el formulario:", error);
    alert("Error al guardar: " + error.message);
});
}

window.Script330 = function()
{
  // CÓDIGO PARA DESCARGAR EL PDF FINAL

console.log("Preparando la descarga del PDF...");
var player = GetPlayer();

// 1. Leer los IDs de Moodle que fueron guardados en las variables de Storyline
var idCurso = player.GetVar("id_curso_moodle");
var idUser = player.GetVar("id_user_moodle");

// 2. Validación Estricta: Si los IDs están vacíos, no se puede continuar.
// Esto asegura que solo un usuario real que entró desde Moodle pueda descargar.
if (idCurso === "" || idUser === "") {
    var errorMsg = "ERROR CRÍTICO: No se encontraron los IDs de Moodle. No se puede generar el documento.";
    console.error(errorMsg);
    alert(errorMsg + " Por favor, reinicie el curso e inténtelo como estudiante.");
    return; // Detiene la ejecución del código si no hay IDs
}

// 3. Construir la URL de descarga usando los IDs recuperados
var baseUrl = "https://virtual.ucundinamarca.edu.co/apps/api-formulario-recursos/public/api/v1/formularios";
var urlDescarga = baseUrl + "/" + idCurso + "/" + idUser + "/pdf";

console.log("Abriendo URL de descarga:", urlDescarga);

// 4. Abrir la URL en una nueva pestaña para iniciar la descarga
window.open(urlDescarga, '_blank');
}

};
