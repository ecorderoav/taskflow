# TaskFlow

Aplicación web de gestión de tareas desarrollada como **Tarea 1 (Fase 1: Fundamentos del desarrollo web)** del Bootcamp de prácticas de Corner Estudios.

Permite crear, completar, eliminar y filtrar tareas con prioridad. Los datos se guardan en el navegador mediante LocalStorage y la aplicación muestra estadísticas en tiempo real. El diseño es responsive y la app se puede usar completamente con el teclado.

**Demo:** https://taskflow-mauve-omega-33.vercel.app

---

## Estado del proyecto

| Paso | Descripción                                   | Estado |
| ---- | --------------------------------------------- | ------ |
| 1    | Configuración del entorno y del repositorio   | Hecho  |
| 2    | Planificación y estructura HTML               | Hecho  |
| 3    | Diseño CSS, responsive y migración a Tailwind | Hecho  |
| 4    | Lógica JavaScript y persistencia              | Hecho  |
| 5    | Despliegue, accesibilidad y extras            | Hecho  |

## Funcionalidades

- Crear tareas con título y prioridad (baja, media o alta).
- Marcar tareas como completadas o volver a dejarlas pendientes.
- Eliminar tareas, o todas las completadas de una vez.
- Filtrar por: todas, pendientes o completadas.
- Estadísticas en tiempo real: total, pendientes, completadas y barra de progreso.
- Persistencia con LocalStorage. Se sincroniza si la app está abierta en varias pestañas.
- Diseño responsive para móvil, tablet y escritorio.
- Animación suave al añadir una tarea (se desactiva si el sistema pide reducir el movimiento).

## Accesibilidad

- HTML semántico (`header`, `main`, `section`, `aside`, `footer`) con encabezados ordenados.
- Todos los campos tienen su `<label>` asociado.
- Navegación completa con teclado: `Tab` para moverse, `Espacio` para completar y `Enter` para añadir o eliminar.
- Enlace "Saltar al contenido principal", visible al pulsar `Tab` por primera vez.
- Anillo de foco visible en todos los elementos interactivos (`focus-visible`).
- Filtros con `aria-pressed` para indicar cuál está activo.
- Región `aria-live` que anuncia a los lectores de pantalla cada acción (tarea añadida, completada, eliminada o filtro aplicado).
- Al eliminar una tarea, el foco pasa a la siguiente para no perder la posición.
- Botones de eliminar con `aria-label` descriptivo ("Eliminar tarea: …").

## Tecnologías

- HTML5 semántico
- Tailwind CSS v4 (con su CLI)
- JavaScript ES6+ (sin frameworks)
- LocalStorage
- Git y GitHub
- Vercel

## Estructura del proyecto

```
taskflow/
├── docs/
│   └── wireframe.svg     # Wireframe de escritorio y móvil
├── public/               # Lo que se publica en Vercel
│   ├── index.html
│   ├── css/
│   │   └── tailwind.css  # Generado con "npm run build" (no se sube a Git)
│   └── js/
│       └── app.js        # Lógica de la aplicación
├── src/
│   └── input.css         # Entrada de Tailwind y variables de diseño (@theme)
├── package.json
├── vercel.json           # Configuración del despliegue
├── .gitignore
└── README.md
```

## Ejecutar en local

Requisitos: [Node.js](https://nodejs.org/) 18 o superior.

```bash
git clone https://github.com/ecorderoav/taskflow.git
cd taskflow
npm install
npm run dev
```

`npm run dev` genera el CSS de Tailwind y lo regenera cada vez que guardas un cambio. Con ese comando en marcha, abre `public/index.html` con la extensión **Live Server** de VS Code.

| Comando         | Qué hace                                                 |
| --------------- | -------------------------------------------------------- |
| `npm run dev`   | Genera el CSS y lo vuelve a generar al guardar cambios   |
| `npm run build` | Genera el CSS minificado para producción                 |

## Decisiones técnicas

- **Diseño "mobile first".** Primero se maquetó con CSS propio (variables, Flexbox y media queries) y después se migró a Tailwind. Los puntos de corte son `sm` (640 px), donde el formulario pasa a una sola fila, y `md` (768 px), donde aparece el panel lateral.
- **Tailwind con CLI y no con CDN.** El CDN de Tailwind solo está pensado para desarrollo. Con la CLI, el CSS final incluye únicamente las clases que se usan (unos 15 KB).
- **Plantilla `<template>`.** Cada tarea se crea clonando la plantilla del HTML, así la estructura visual está en el HTML y no dentro de cadenas de JavaScript.
- **Seguridad.** El texto de las tareas se inserta con `textContent`, nunca con `innerHTML`, para evitar inyección de HTML (XSS).
- **Estado y renderizado.** Toda la información está en un array `tasks`. Cada acción modifica el array, lo guarda en LocalStorage y vuelve a pintar la interfaz con `render()`.
- **Delegación de eventos.** Un único listener en la lista gestiona los clics de todas las tareas, incluidas las que se crean después.
- **Robustez.** Si los datos de LocalStorage están dañados, la app empieza con la lista vacía en lugar de romperse.

## Despliegue

La app está desplegada en **Vercel** y se conecta con el repositorio de GitHub. Cada push a `main` genera un despliegue nuevo automáticamente.

Vercel ejecuta `npm run build` y publica la carpeta `public/`, tal como se indica en `vercel.json`.

## Flujo de trabajo con Git

- `main`: rama estable. Cada cambio que llega a `main` se despliega en Vercel.
- Cada paso o funcionalidad se desarrolla en su propia rama (`feature/...`) y se integra en `main` mediante una Pull Request.
- Los mensajes de commit siguen [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/): `feat:`, `fix:`, `style:`, `refactor:`, `docs:`.

## Posibles mejoras

- Editar el texto de una tarea.
- Buscar tareas por texto.
- Ordenar arrastrando las tareas (drag and drop).
- Fecha límite y ordenación por prioridad.

## Autor

**Erik Cordero**, estudiante de CFGS en Desarrollo de Aplicaciones Multiplataforma (DAM).
GitHub: [@ecorderoav](https://github.com/ecorderoav)
