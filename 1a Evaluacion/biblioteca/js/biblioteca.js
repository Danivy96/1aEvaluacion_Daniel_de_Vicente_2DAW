import { Libro } from "./libro.js";

//Clase biblioteca que contiene todos los datos asi como las funciones de búsqueda, filtrado, estadísticas y ordenamiento

export class Biblioteca {
  /**
   * Crea una biblioteca que está vacía
   * @returns {Biblioteca} La nueva biblioteca creada.
   */
  constructor() { 
    this.libros = []; //Array para guardar todos los objetos libro
  }

  /**
   * Añade un libro al catálogo si es una instancia de Libro.
   * @param {Libro} libro libro que se añade al catálogo
   * @returns {boolean} true en caso de ser un libro, si no lo es devuelve false
   */
  agregar(libro) {
    if (libro instanceof Libro) { //comprueba si el libro es una instancia de la clase
      this.libros.push(libro);  //si lo es, lo añade al final del array libros
      return true;
    }
    return false; //devuelve false si no es un libro (solo texto o num, etc.)
  }

  /**
   * Crea libros a traves de una linea de texto, separados con ; y los convierte en isntancias
   * @param {string} texto texto con el siguiente formato: "titulo;autor;anio;paginas;genero;si".
   * @returns {void}
   */
  cargarDesdeTexto(texto) {
    const lineas = texto.split("\n"); //creamos un array con cada linea como posición, separado por un salto de linea
    for (const linea of lineas) {
      const campos = linea.split(";");  //separamos los datos con ;
      if (campos.length === 6) { // ignora campos en blanco
        const titulo = campos[0].trim();//elimina espacios en blanco
        const autor = campos[1].trim();
        const anio = Number(campos[2]); // convierte el año en int
        const paginas = Number(campos[3]); // igual que año
        const genero = campos[4].trim();  
        const disponible = campos[5].trim().toLowerCase() === "si"; // convierte la disponibilidad en booleano, acepta mayúscula y minúscula
        this.agregar(new Libro(titulo, autor, anio, paginas, genero, disponible)); //creamos el nuevo objeto
      }
    }
  }

  /**
   * Busca líbro por título o autor con un texto
   * @param {string} texto texto que se busca
   * @returns {Libro[]} los libros encontrados
   */
  buscar(texto) {
    const buscado = texto.toLowerCase();  //para aceptar un texto tanto en minúsculas como en mayúsculas 
    return this.libros.filter(
      (libro) =>
        libro.titulo.toLowerCase().includes(buscado) ||
        libro.autor.toLowerCase().includes(buscado)
    );  //filta según el resultado si es un título o un autor
  }

  /**
   * Filtra los libros por género.
   * @param {string} genero genero a buscar
   * @returns {Libro[]} libros con ese género
   */
  filtrarPorGenero(genero) {
    return this.libros.filter((libro) => libro.genero === genero);  //compara el género con el género buscado
  }

  /**
   * Filtra los libros por disponibilidad.
   * @param {boolean} disponible booleano para indicar si esta disponible o no
   * @returns {Libro[]} libros que coinciden con el estado que se busca
   */
  filtrarPorDisponibilidad(disponible) {
    return this.libros.filter((libro) => libro.disponible === disponible);
  }

  /**
   * crea una copia del array y los ordena según un campo
   * @param {string} campo campo con el que se ordena el array 
   * @param {boolean} [ascendente=true] true en caso de ser ordenados ascendentemente
   * @returns {Libro[]} Crea una nueva lista con los resultados ordenados
   */
  ordenarPor(campo, ascendente = true) {
    const copia = [...this.libros]; // crea una copia del array libros, para no tocarlo
    copia.sort((a, b) => {
      let resultado;
      if (typeof a[campo] === "string") {
        resultado = a[campo].localeCompare(b[campo]); // para ordenarlos alfabéticamente en caso de ser string
      } else {
        resultado = a[campo] - b[campo]; // ordena de mayor a menos en caso de ser un número
      }
      return ascendente ? resultado : -resultado; //si es true, devuelve ordenado de manera ascendente, si no, a la inversa
    });
    return copia;
  }

  /**
   * Obtiene los géneros sin repetir.
   * @returns {string[]} lista de géneros.
   */
  generos() {
    const conjunto = new Set(this.libros.map((libro) => libro.genero)); //map coge el género, set hace que sean valores únicos sin repetirse
    return [...conjunto]; //devuelve el array del set 
  }

  /**
   * Devuelve un objeto con todas las estadísticas del catálogo
   * @returns {{total: number, disponibles: number, prestados: number, mediaPaginas: number, libroMasAntiguo: Libro, librosPorGenero: Map<string, number>}}
   */
  estadisticas() {
    const total = this.libros.length; //total de libros
    const disponibles = this.filtrarPorDisponibilidad(true).length; //total de libros disponibles
    const sumaPaginas = this.libros.reduce((suma, libro) => suma + libro.paginas, 0);//suma de todas las páginas
    const mediaPaginas = total === 0 ? 0 : Math.round(sumaPaginas / total); //media de páginas
    const libroMasAntiguo = this.ordenarPor("anio")[0]; // ordena por antgigúedad, empezando con el más antíguo

    const librosPorGenero = new Map();  //map que guarda todos los libros por cada género
    for (const libro of this.libros) {
      const cantidad = librosPorGenero.get(libro.genero) || 0;
      librosPorGenero.set(libro.genero, cantidad + 1);  //contador que sube por cada libro en ese género
    }

    return {  //devuelve todas las estadísticas
      total,
      disponibles,
      prestados: total - disponibles, 
      mediaPaginas,
      libroMasAntiguo,
      librosPorGenero,
    };
  }
}

//objeto catálogo que se exporta a app.js
export const catalogo = new Biblioteca();

// Libros añadidos uno a uno , por defecto están disponibles si no se especifica
catalogo.agregar(new Libro("Niebla", "Miguel de Unamuno", 1914, 280, "novela"));
catalogo.agregar(new Libro("El Quijote", "Miguel de Cervantes", 1605, 1250, "novela"));
catalogo.agregar(new Libro("La casa de Bernarda Alba", "Federico García Lorca", 1945, 120, "teatro", false));
catalogo.agregar(new Libro("Dune", "Frank Herbert", 1965, 412, "novela"));
catalogo.agregar(new Libro("El problema de los 3 cuerpos", "Cixin Liu", 2008, 336, "novela"));
catalogo.agregar(new Libro("El nombre del Viento", "Patrick Rothfuss", 2007, 613, "novela", false));
catalogo.agregar(new Libro("Los 39 escalones (adaptación teatral)", "Patrick Barlow", 2005, 72, "teatro"));

// Libros cargados desde texto, cada libro está separado por ;
catalogo.cargarDesdeTexto(`
Elantris;Brandon Sanderson;2005;492;novela;si
Legion;Dan Abnett;2008;412;novela;no
El retorno del Rey;J.R.R. Tolkien;1955;415;novela;si
La sombra sobre Innsmouth;H.P. Lovecraft;1936;158;novela;si
La llamada de Cthulhu;H.P. Lovecraft;1928;40;relato corto;si
The art of Ratchet & Clank;Insomniac Games;2018;248;libro de arte;no
`);
