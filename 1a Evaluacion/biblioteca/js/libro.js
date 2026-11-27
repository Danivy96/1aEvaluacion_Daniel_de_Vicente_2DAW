/**
 * Representa un libro del catálogo.
 */
export class Libro {
  /**
   * @param {string} titulo título del libro.
   * @param {string} autor autor del libro.
   * @param {number} anio año en el que se publicó
   * @param {number} paginas número de páginas.
   * @param {string} genero género 
   * @param {boolean} [disponible=true] disponibilidad del libro
   */
  constructor(titulo, autor, anio, paginas, genero, disponible = true) {
    this.titulo = titulo;
    this.autor = autor;
    this.anio = anio;
    this.paginas = paginas;
    this.genero = genero;
    this.disponible = disponible;
  }

  /**
   * Considera el libro como prestado.
   * @returns {boolean} true si se ha prestado; false si ya estaba prestado.
   */
  prestar() {
    if (!this.disponible) {
      return false; //devuelve false en caso de que no esté disponible
    }
    this.disponible = false;  //disponible pasa a ser false si se presta el libro
    return true;  
  }

  /**
   * Considera el libro como disponible.
   * @returns {boolean} lo contrario que la función prestar
   */
  devolver() {
    if (this.disponible) {  
      return false; //ya está disponible, no se puede devolver
    }
    this.disponible = true; //deja de estar prestado
    return true;
  }

  /**
   * Calcula los años desde la publicación usando Date.
   * @returns {number} antigúedad en años como un number
   */
  antiguedad() {
    const anioActual = new Date().getFullYear();  //para obtener el año actual automáticamente
    return anioActual - this.anio;  //se resta del actual el año de publicación del libro
  }

  /**
   * Devuelve un texto breve con el resumen del libro.
   * @returns {string} texto en formato string
   */
  resumen() {
    return `${this.titulo} — ${this.autor} (${this.anio})`; //devuelve el título, autor y año de publicación
  }
}
