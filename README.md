# Tienda

M6 · Boss Final: Next.js — Web Development I.

## Funcionamiento
Es una página de una tienda de ropa. Se pueden explorar productos, filtrar por categoría y añadir a la bolsa. Como los productos salen de una api propia, en otro apartado de la tienda se pueden editar o agregar nuevos productos.

## Uso de IA
Para este trabajo, he empleado chatGPT para varios apartados. En primer lugar, yo he pensado y creado la estructura de ficheros (cuáles necesitan not-found,loading, en cuál habrá una ruta dinámica...). En el fichero lib, le encargué que crease las funciones para obtenerProductos, hacer las peticiones para actualizar,crear,borrar, y también para validar producto. La parte que más le he delegado ha sido la de control de errores, devolviendo para cada caso distintos tipos de mensajes (400,409...). También le delegué gran parte del componente FormularioProducto: le pedí que generase el form y luego yo lo revisé. La parte en la que más me ayudó fue en el apartado api\productos. Separó en dos archivos route: uno para productos en general (solo GET y POST) y otro para cada prodcuto dinámico específico (GET,PUT,DELETE).

Finalmente, me ayudó con el diseño Tailwind de la aplicación. Le delegué gran parte del desarrollo de estilos a partir de ciertas indicaciones de preferencia. Hay una serie de textos a lo largo de la pagina que no aportan nada a la lógica del proyecto; buena parte de ellos también son generados por chatGPT.

Como añadido, he implementado pruebas de Vitest. Algunas las he hecho yo, pero como es una tarea simple pero tediosa, le he encargado a chatGPT que las haga,siguiendo mis indicaciones.

## Autopsia1.
2. Para la lista de productos, inicialmente tenía pensado dejarlo en una array y trabajr con él desde los módulos necesarios. Al pedirle que revisara esto, chatGPT me dijo que era mejor usar globalThis, para prevenir que los datos cambien en cada redespliegue
3. A la hora de diseñar el formulario para editar o agregar un producto, tenía en mente diseñar uno para cada caso. ChatGPT me corrigió y sugirió que sería mejor unirlo en uno. Depende del parámetro que se le pasase, sería de un tipo u otro (sin parámetro es para crear, con un parámetro es editar ese producto)