import { catalogo } from "./biblioteca.js";

const TEXTO_BUSQUEDA = "de";
const indice = document.getElementById("indice"); //Indice con los enlaces
const contenedor = document.getElementById("contenedor"); //Contenedor vacío, zona principal donde irán las secciones
const panel = document.getElementById("estadisticas");  //Panel con las estadísticas totales

/**
 * Pinta una sección con su encabezado y una tarjeta por libro.
 * Crea un bloque y le pone un título, y dentro una tarjeta por cada libro
 * @param {string} titulo Titulo de la sección, donde va el encabezado
 * @param {Libro[]} lista Array con todos los libros que se van a mostrar
 * @returns {void}
 */
function pintarSeccion(titulo, lista) {
  const seccion = document.createElement("section");  //crea una etiqueta sección sección
  seccion.classList.add("seccion"); //clase para luego poder modificarlo en el css
  seccion.innerHTML = `<h2 class="titulo-seccion">${titulo}</h2>`; //le añade un título dentro del section

  if (lista.length === 0) {
    seccion.innerHTML += `<p class="vacio">No hay libros en esta sección</p>`; //sino hay libros, avisa 
  } else {
    const rejilla = document.createElement("div");  //crea un div a modo de rejilla para organizar las tarjetas
    rejilla.classList.add("rejilla"); //para el css

    for (const libro of lista) {  //bucle para recorrer los libros de la lista
      const tarjeta = document.createElement("article");  //creará por cada libro una tarjeta en formato article
      tarjeta.classList.add("tarjeta"); //css
      tarjeta.classList.add(libro.disponible ? "disponible" : "prestado");  //para modificar el css en caso estar disponible o prestado
      tarjeta.innerHTML = ` 
        <h3 class="titulo">${libro.titulo}</h3>
        <p class="autor">${libro.autor}</p>
        <p class="dato">Año: ${libro.anio}</p>
        <p class="dato">Páginas: ${libro.paginas}</p>
        <p class="dato">Género: ${libro.genero}</p>
        <p class="dato">Estado: ${libro.disponible ? "Disponible" : "Prestado"}</p>
      `;  //todos los datos del libro dentro de su tarjeta
      if (!libro.disponible) {
        tarjeta.innerHTML += `<span class="etiqueta-prestado">Prestado</span>`;//crea una clase nueva para el css en caso de estar prestado
      } else {
        tarjeta.innerHTML += `<span class="etiqueta-disponible">Disponible</span>`;
      }
      rejilla.append(tarjeta);  //incluye la tarjeta creada dentro de la rejilla
    }
    seccion.append(rejilla);  //una vez recorrido el bucle, mete la rejilla con todos los tarjetas dentro de la sección
  }

  contenedor.append(seccion); //la sección irá dentro del contenedor creado.
}

/**
 * Busca un libro por su título (o parte del título que coincida).
 * @param {string} titulo titulo o texto a buscar
 * @returns {Libro | undefined} Devuelve la primera posición del array o nada si no ha encontrado libro
 */
function buscarLibro(titulo) {
  return catalogo.buscar(titulo)[0]; //Solo devuelve el primero que encuentre en esa posición (en caso de coincidir más de uno por palabra)
}

/**
 * Pinta el índice,da una id única a todas las secciones, y crea un enlace de cada sección en el índice
 * @returns {void}
 */
function pintarIndice() {
  const secciones = document.querySelectorAll(".seccion");  //filtra por sección
  let numId = 1;  //contador para enumerar las secciones y hacerlas únicas
  for (const seccion of secciones) { //bucle para recorrer las secciones
    seccion.id = `seccion${numId}`;  //crea una id con el nombre seccion y le asigna un numero (numId)
    const titulo = seccion.querySelector("h2").textContent; //titulo del enlace por cada sección
    indice.innerHTML += `<a href="#seccion${numId}">${titulo}</a>`;  //añade el enlace dentro del indice
    numId++;  //el contador sube para mantener la id única
  }
}

/**
 * Pinta el panel con las estadísticas del catálogo.
 * @returns {void}
 */
function pintarEstadisticas() {
  const datos = catalogo.estadisticas();  //calcula las estadísicas del catálogo de libross

  let texto = ` 
    <p class="dato-panel">Total: ${datos.total}</p>
    <p class="dato-panel">Disponibles: ${datos.disponibles}</p>
    <p class="dato-panel">Prestados: ${datos.prestados}</p>
    <p class="dato-panel">Media de páginas: ${datos.mediaPaginas}</p>
    <p class="dato-panel">Más antiguo: ${datos.libroMasAntiguo.resumen()}</p>
  `; //crea el texto con todas las estadísticas 
  for (const [genero, cantidad] of datos.librosPorGenero) { //bucle que imprime el número de libros por género
    texto += `<p class="dato-panel">${genero}: ${cantidad}</p>`;
  }
    //finaliza pintando el título con los datos en el panel de estadísticas
  panel.innerHTML = `<h2 class="titulo-seccion">Estadísticas</h2><div class="datos-panel">${texto}</div>`;
}

//muestra en la consola una tabla con TODOS los libros
console.table(catalogo.libros);

// Console logs para simular libros prestados o devueltos, devuelve true si se realiza correctamente
console.log("Prestar El Quijote:", buscarLibro("El Quijote").prestar());
console.log("Prestar Dune:", buscarLibro("Dune").prestar());
console.log("Prestar La llamada de Cthulhu:", buscarLibro("La llamada de Cthulhu").prestar());
console.log("Devolver La casa de Bernarda Alba:", buscarLibro("Bernarda Alba").devolver());
console.log("Prestar Legion (ya estaba prestado):", buscarLibro("Legion").prestar());

// Pinta las secciones
pintarSeccion("Catálogo completo", catalogo.ordenarPor("titulo"));  //Por orden alfabético
pintarSeccion("Libros disponibles", catalogo.filtrarPorDisponibilidad(true)); //Por su disponibilidad
pintarSeccion("Libros prestados", catalogo.filtrarPorDisponibilidad(false));  //Si están prestados

for (const genero of catalogo.generos()) {  //Pinta cada género con sus libros correspondientes
  pintarSeccion(`Género: ${genero}`, catalogo.filtrarPorGenero(genero));
}

pintarSeccion("Los 5 libros más antiguos", catalogo.ordenarPor("anio").slice(0, 5)); //Por antiguedad

// Realiza dos filtrados, primero por el géenro "novela" y luego por los que están disponibles con ese género
const novelasDisponibles = catalogo.filtrarPorGenero("novela").filter((libro) => libro.disponible); //filter para crear un array nuevo
novelasDisponibles.sort((a, b) => a.paginas - b.paginas); //sort para el nuevo array creado, para no modificar el original
pintarSeccion("Novelas disponibles ordenadas por páginas", novelasDisponibles); //los ordena por número de páginas

pintarSeccion(`Resultados de la búsqueda: "${TEXTO_BUSQUEDA}"`, catalogo.buscar(TEXTO_BUSQUEDA)); //resultados por buscar "de"

pintarIndice(); //pinta el indice por completo
pintarEstadisticas(); //pinta todas las estadísictas una vez hecho préstamos o devoluciones
