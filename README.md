# Estudio Contreras — Página principal

Proyecto estático preparado para desplegar en Vercel.

## Estructura

- `index.html`: estructura de la página.
- `css/styles.css`: estilos, diseño responsive y animaciones.
- `js/main.js`: menú móvil, año automático y formulario de contacto.
- `assets/img/`: carpeta para imágenes propias del proyecto.

## Publicar en Vercel

1. Descomprime el ZIP.
2. En Vercel, crea un proyecto nuevo e importa o sube esta carpeta.
3. Selecciona el framework **Other** si Vercel solicita uno.
4. Deja vacíos Build Command y Output Directory; es un sitio estático.
5. Despliega.

## Personalización

- Sustituye las imágenes de Unsplash declaradas en `css/styles.css` por fotografías propias cuando estén disponibles.
- Reemplaza el monograma `EC` por el logotipo oficial si lo tienes.
- El formulario abre el cliente de correo del visitante (`mailto`); no guarda ni envía datos a un servidor.
- Para AnyChat/WebChat, pega el script oficial en `index.html` justo antes de `</body>`.

No requiere PHP, base de datos ni variables de entorno.
