# Biblioteca — Proyecto DEC + DIW | 2º DAW Daniel de Vicente Stracchi

Aplicación web estática que muestra el catálogo de una biblioteca en distintas vistas, índice de navegación y panel de estadísticas generados dinámicamente con JavaScript y estilizados con CSS.

```
biblioteca/
├── index.html
├── README.md
├── css/estilos.css
└── js/
    ├── libro.js        exporta la clase Libro
    ├── biblioteca.js   importa Libro, exporta Biblioteca y catálogo
    └── app.js          importa el catálogo, pinta la página y realiza las simulaciones en la consola
```

## Capturas
- Aplicación: `captura01.png`
- Consola del navegador: `captura02.png`
- Validador HTML del W3C sin errores: `captura03.png`

## Arquitectura

En este proyecto, rodo transcurre en el navegador del usuario (cliente). Carga los libros, simula los préstamos y crear las secciones, tarjetas, índice y estadísticas en la página. 
Como no hay servidor ni base de datos, los datos viven solo en la memoria mientras la página está abierta y se reinician al recargar.
Para guardar los préstamos realizados haría falta un servidor con una API y una base de datos. 
Se usa JavaScript porque es el lenguaje que se ejecuta en el navegador de forma nativa, sin necesidad de un programa y es el que da dinamismo y modifica la página junto a la estructura de HTML y los estilos de CSS(en el cliente también existen opciones como TypeScript o WebAssembly). 
Al cargar app.js como módulo (type="module"), el script se ejecuta de forma diferida, cada módulo manteniéndose por separado, y compartiéndose usando export e import, sin usar variables globales. Hace falta un servidor local como Live Server de Visual Studio Code porque los módulos no funcionan bien abriendo el archivo directo con file://.
Lenguaje interpretado vs programa compilado:
Javascript es un lenguaje interpretado, es decir,no necesita instalar ni compilar para cada sistema, y se puede usar en cualquier navegador, aunque también lo hace un poco más lento al no ser un programa compilado. Además, los errores solo salen después de ejecutar el programa.
Herramientas:
Para programar se ha usado principalmente Visual Studio Code, asi como el plug-in Live Server
Para comprobar y depurar el código, se ha utilizado la consola y el depurador del navegador, así como W3C para el HTML

## Decisiones
- Combinación de filtros: primero nos quedamos solo con las novelas (filtrarPorGenero("novela")) y, de esas, elegimos únicamente las que están libres (libro.disponible).
- Ordenar sin cambiar el original: en ordenarPor() hacemos primero una copia del array con [...this.libros] antes de ordenarlo con .sort(), así el catálogo original no cambia y cada vista puede ordenarse como quiera sin molestar a las demás.
- Convertir texto a su tipo real en cargarDesdeTexto(): partimos cada línea por ;, quitamos espacios extra con .trim(), convertimos el año y las páginas a número con Number(...) y pasamos "si" a true para saber si el libro está disponible (o false si no lo está).