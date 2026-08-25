# Portafolio Personal — José Martinez Leon

## Descripción

Portafolio personal desarrollado para la Actividad Integradora 2. Mantiene la estructura de la Actividad 1 y agrega interactividad con JavaScript, validación del formulario y persistencia de datos con `localStorage`.

## Información del estudiante

- Nombre: José Martinez Leon
- Área: Redes informáticas y ciberseguridad
- Actividad actual: Trabajo en la ATM brindando servicios relacionados con ciberseguridad.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Git
- GitHub
- SVG
- Diseño responsive

## Funcionalidades de la Actividad Integradora 2

- Archivo externo `script.js` enlazado desde `index.html`.
- Eventos `click`, `mouseover`, `mouseout`, `input` y `submit` mediante `addEventListener()`.
- Manipulación del DOM para mostrar mensajes, contar visitas y cambiar clases CSS.
- Funciones JavaScript y estructura condicional `if`.
- Validación básica del formulario de contacto antes de mostrar la confirmación.
- Modo oscuro con botón interactivo.
- Uso de `localStorage` para conservar el modo elegido y el contador de visitas.
- Uso de `localStorage` para recuperar el borrador del formulario después de recargar la página.

## Estructura del proyecto

```text
portafolio-jose-martinez/
├── index.html
├── styles.css
├── script.js
├── README.md
└── img/
    ├── avatar.svg
    ├── proyecto-1.svg
    └── proyecto-2.svg
```

## Cómo visualizar el proyecto

1. Descarga o clona el repositorio.
2. Abre la carpeta del proyecto en Visual Studio Code.
3. Ejecuta `index.html` en un navegador o utiliza la extensión **Live Server**.
4. Para comprobar `localStorage`, cambia el modo oscuro, escribe datos en el formulario y recarga la página.

## Git y GitHub

La Actividad Integradora 2 se desarrolló mediante commits separados para evidenciar el progreso:

1. `Integracion del archivo JavaScript`
2. `Implementacion de eventos interactivos`
3. `Manipulacion dinamica del DOM`
4. `Validacion del formulario de contacto`
5. `Persistencia con LocalStorage y actualizacion del README`
6. `Ajustes finales de JavaScript y validacion de correo`

## GitHub Pages

Para publicar el sitio desde GitHub:

1. Abre **Settings** en el repositorio.
2. Entra a **Pages**.
3. Selecciona **Deploy from a branch**.
4. Selecciona la rama `master` y la carpeta `/ (root)`.
5. Guarda los cambios y espera a que GitHub genere el enlace.

## Nota

El formulario realiza una validación en el navegador. No envía información a un servidor.
