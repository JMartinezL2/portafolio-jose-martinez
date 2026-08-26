# Portafolio Personal — José Martinez Leon

##  Descripción

Este proyecto consiste en el desarrollo de un **portafolio personal interactivo**, realizado como parte de las **Actividades Integradoras 1 y 2**.

En la **Actividad Integradora 1** se desarrolló la estructura y el diseño del portafolio utilizando **HTML5 y CSS3**.

Posteriormente, en la **Actividad Integradora 2**, se incorporaron funcionalidades interactivas mediante **JavaScript**, incluyendo eventos, manipulación del DOM, validación del formulario y almacenamiento de información con `localStorage`.

---

##  Información del estudiante

- **Nombre:** José Martinez Leon
- **Área:** Redes informáticas y ciberseguridad
- **Actividad actual:** Trabajo en la ATM brindando servicios relacionados con ciberseguridad.

---

#  Actividad Integradora 1

## Desarrollo de un portafolio personal utilizando HTML, CSS y GitHub

Durante la Actividad Integradora 1 se desarrolló la estructura inicial y el diseño visual del portafolio personal.

### 🛠️ Tecnologías utilizadas

- HTML5
- CSS3
- Git
- GitHub
- SVG
- Diseño responsive

###  Funcionalidades implementadas

- Creación de la estructura principal del portafolio.
- Uso de etiquetas semánticas de HTML5:
  - `header`
  - `nav`
  - `main`
  - `section`
  - `article`
  - `footer`
- Archivo principal `index.html`.
- Hoja de estilos externa `styles.css`.
- Organización de imágenes dentro de la carpeta `img`.
- Creación de las secciones:
  - Inicio
  - Sobre mí
  - Habilidades
  - Proyectos
  - Contacto
- Uso de clases CSS para organizar los estilos.
- Uso de variables CSS mediante `:root`.
- Implementación de `display: flex`.
- Uso del efecto `:hover`.
- Diseño responsive para dispositivos móviles.
- Creación de un formulario visual de contacto.
- Uso de Git para el control de versiones.
- Publicación del proyecto mediante GitHub Pages.

###  Commits realizados

Durante el desarrollo de la Actividad Integradora 1 se realizaron los siguientes commits:

1. `Estructura inicial del proyecto`
2. `Agregada navegación y sección principal`
3. `Agregadas secciones sobre mí y habilidades`
4. `Agregada sección de proyectos y contacto`
5. `Aplicados estilos finales al portafolio`
6. `Mejoras visuales`

---

#  Actividad Integradora 2

## Desarrollo de un portafolio personal interactivo utilizando JavaScript y GitHub

En la Actividad Integradora 2 se actualizó el portafolio desarrollado anteriormente, incorporando nuevas funcionalidades mediante **JavaScript**.

El objetivo fue convertir el sitio estático desarrollado en la Actividad 1 en un sitio más dinámico e interactivo.

###  Tecnologías agregadas

- JavaScript
- Manipulación del DOM
- Eventos con `addEventListener()`
- `localStorage`

###  Funcionalidades implementadas

#### Integración de JavaScript

- Creación del archivo externo `script.js`.
- Enlace correcto del archivo `script.js` desde `index.html`.
- Separación del código JavaScript del código HTML.

#### Eventos interactivos

Se implementaron diferentes eventos mediante `addEventListener()`:

- `click`
- `mouseover`
- `mouseout`
- `input`
- `submit`

#### Manipulación del DOM

Se utilizó JavaScript para:

- Mostrar mensajes interactivos.
- Cambiar clases CSS.
- Actualizar información dinámicamente.
- Contar las visitas realizadas al sitio.

#### Funciones y estructuras condicionales

- Creación de funciones en JavaScript.
- Uso de estructuras condicionales mediante `if`.

#### Validación del formulario

El formulario de contacto cuenta con una validación básica antes de mostrar el mensaje de confirmación.

Se verifica que los campos necesarios contengan información antes de procesar el formulario.

####  Modo oscuro

Se implementó un botón interactivo que permite cambiar entre el modo normal y el modo oscuro.

####  Uso de localStorage

Se utilizó `localStorage` para conservar información en el navegador, incluyendo:

- El modo de visualización seleccionado por el usuario.
- El contador de visitas.
- El borrador de la información escrita en el formulario.

De esta manera, algunos datos pueden mantenerse incluso después de recargar la página.

###  Commits realizados

Para evidenciar el desarrollo de la Actividad Integradora 2 se realizaron los siguientes commits:

1. `Integración del archivo JavaScript`
2. `Implementación de eventos interactivos`
3. `Manipulación dinámica del DOM`
4. `Validación del formulario de contacto`
5. `Persistencia con LocalStorage y ajustes finales`

---

#  Estructura del proyecto

```text
portafolio-jose-martinez/
│
├── index.html
├── styles.css
├── script.js
├── README.md
│
└── img/
    ├── avatar.svg
    ├── proyecto-1.svg
    └── proyecto-2.svg
    └── imagen.png
    └── imagen2.png
