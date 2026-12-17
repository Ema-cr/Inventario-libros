1.Que es manipulacion del DOM?:

- La manipulación del DOM consiste en usar código (normalmente JavaScript) para cambiar una página web mientras está abierta en el navegador, sin recargarla.
El DOM (Document Object Model, o Modelo de Objetos del Documento) es la representación que el navegador crea de tu HTML, organizada como un árbol donde cada etiqueta, atributo y texto es un nodo que puedes leer o modificar

2. Que metodos se usan para capturar los datos en el DOM?:

- Para capturar datos se hacen dos cosas: primero seleccionas el elemento y luego lees la información que contiene.
-getElementById("id") ===	El elemento con ese id
-querySelector("css")	=== El primer elemento que coincide con el selector
-querySelectorAll("css") ===	Todos los que coinciden (NodeList)
-getElementsByClassName("clase") ===	Todos los que tienen esa clase
-getElementsByTagName("etiqueta") ===	Todos los de esa etiqueta

3. Para insertar datos puedes cambiar el contenido de un elemento que ya existe o crear elementos nuevos y añadirlos a la página.

- Cambiar un elemento existente:
document.querySelector("#titulo").textContent = "Nuevo título"; // texto
document.querySelector("#nombre").value = "Ana";                // campo de formulario
document.querySelector("#foto").setAttribute("src", "foto.jpg"); // atributo
document.querySelector("#caja").innerHTML = "<strong>Hola</strong>"; // HTML

- Crear e insertar elementos nuevos:

append() / appendChild()  ===	Al final, dentro del elemento
prepend() ===	Al principio, dentro del elemento
before() ===	Antes del elemento
after() ===	Después del elemento
insertAdjacentHTML() ===	En la posición que indiques, a partir de texto HTMl.