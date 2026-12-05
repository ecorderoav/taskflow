# TaskFlow

Aplicación web de gestión de tareas desarrollada como **Tarea 1 (Fase 1: Fundamentos del desarrollo web)** del Bootcamp de prácticas de Corner Estudios.

Permite crear, completar, eliminar y filtrar tareas. Los datos se guardan en el navegador mediante LocalStorage y la aplicación muestra estadísticas en tiempo real. El diseño es responsive y funciona tanto en móvil como en escritorio.

**Demo:** _pendiente de despliegue en Vercel_

---

## Estado del proyecto

En desarrollo.

| Paso | Descripción                                   | Estado     |
| ---- | --------------------------------------------- | ---------- |
| 1    | Configuración del entorno y del repositorio   | Hecho      |
| 2    | Planificación y estructura HTML               | Pendiente  |
| 3    | Diseño CSS, responsive y migración a Tailwind | Pendiente  |
| 4    | Lógica JavaScript y persistencia              | Pendiente  |
| 5    | Despliegue, accesibilidad y extras            | Pendiente  |

## Funcionalidades

- Crear tareas nuevas
- Marcar tareas como completadas
- Eliminar tareas
- Filtrar por: todas, pendientes o completadas
- Estadísticas en tiempo real (total, pendientes, completadas y progreso)
- Persistencia de datos con LocalStorage
- Diseño responsive (móvil y escritorio)
- Accesibilidad: navegación por teclado y atributos ARIA

## Tecnologías

- HTML5 semántico
- CSS3 (variables, Flexbox, media queries)
- JavaScript ES6+
- Tailwind CSS
- Git y GitHub
- Vercel

## Estructura del proyecto

> Se actualizará conforme avance el desarrollo.

```
taskflow/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── README.md
└── .gitignore
```

## Ejecutar en local

1. Clona el repositorio:
   ```bash
   git clone https://github.com/ecorderoav/taskflow.git
   cd taskflow
   ```
2. Abre `index.html` en el navegador o usa la extensión **Live Server** de VS Code.

## Flujo de trabajo con Git

- `main`: rama estable. Cada cambio que llega a `main` se despliega automáticamente en Vercel.
- Cada funcionalidad se desarrolla en su propia rama (`feature/nombre-funcionalidad`) y se integra en `main` mediante una Pull Request.
- Los mensajes de commit siguen la convención [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/):
  - `feat:` nueva funcionalidad
  - `fix:` corrección de errores
  - `style:` cambios de diseño o formato
  - `docs:` documentación
  - `refactor:` mejoras de código sin cambiar el comportamiento

## Despliegue

Desplegado en **Vercel** con despliegue automático desde la rama `main`.

## Autor

**Erik Cordero**, estudiante de CFGS en Desarrollo de Aplicaciones Multiplataforma (DAM).
GitHub: [@ecorderoav](https://github.com/ecorderoav)
