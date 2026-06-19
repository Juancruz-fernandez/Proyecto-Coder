# Sakura - Centro Cultural Japones

Proyecto final academico para un curso introductorio de Desarrollo Web.

## Descripcion

Sitio web institucional estatico para un centro cultural japones ficticio. El proyecto demuestra HTML semantico, CSS, Box Model, Flexbox, Grid, Bootstrap 5, SASS, animaciones, SEO basico y responsive design.

## Paginas

- `index.html`: inicio, hero, presentacion, servicios, eventos y llamado a la accion.
- `pages/historia.html`: historia de Japon, origen institucional y linea temporal.
- `pages/cultura.html`: gastronomia, festivales, arte, cultura moderna y galeria con CSS Grid.
- `pages/talleres.html`: cursos, tarjetas con Flexbox y tabla de horarios.
- `pages/contacto.html`: formulario, datos institucionales, redes, ubicacion y preguntas frecuentes.

## Tecnologias utilizadas

- HTML5 semantico
- CSS3
- Flexbox
- CSS Grid
- Bootstrap 5 por CDN
- SCSS con variables, nesting, mixins, extend y partials
- JavaScript basico
- SEO basico

## Estructura

```text
Proyecto/
├── index.html
├── pages/
│   ├── historia.html
│   ├── cultura.html
│   ├── talleres.html
│   └── contacto.html
├── scss/
│   ├── style.scss
│   ├── _variables.scss
│   ├── _mixins.scss
│   ├── _header.scss
│   ├── _footer.scss
│   ├── _home.scss
│   ├── _historia.scss
│   ├── _cultura.scss
│   ├── _talleres.scss
│   └── _contacto.scss
├── css/
│   └── style.css
├── assets/
│   └── img/
└── js/
    └── main.js
```

## Uso local

Abrir `index.html` en el navegador. No requiere servidor ni instalacion de dependencias.

## Compilar SASS

Si se instala Sass de forma local o global, se puede compilar con:

```bash
sass scss/style.scss css/style.css
```

## Commits sugeridos

1. Estructura inicial del proyecto
2. Maquetacion HTML semantica
3. Estilos base con CSS
4. Integracion de Bootstrap
5. Organizacion de estilos con SASS
6. Ajustes responsive
7. Animaciones y transiciones
8. SEO basico por pagina
9. Preparacion para deploy

## Deploy

### Netlify

1. Subir el repositorio a GitHub.
2. Ingresar a Netlify y seleccionar "Add new site".
3. Elegir el repositorio.
4. Dejar el campo de build command vacio.
5. Usar `/` como publish directory.
6. Publicar el sitio.

### Vercel

1. Subir el repositorio a GitHub.
2. Importar el proyecto desde Vercel.
3. Seleccionar framework "Other".
4. Dejar el build command vacio.
5. Publicar el sitio.
