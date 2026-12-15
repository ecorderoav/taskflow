# Biblioteca de prompts

Prompts reutilizables para el desarrollo de TaskFlow. Cada uno indica la técnica que usa y el resultado obtenido al probarlo.

## Estructura de un buen prompt

| Parte            | Pregunta que responde            | Ejemplo                                       |
| ---------------- | -------------------------------- | --------------------------------------------- |
| **Rol**          | ¿Quién debe ser la IA?           | "Actúa como desarrollador frontend senior"    |
| **Contexto**     | ¿Sobre qué trabaja?              | "App de tareas en HTML, Tailwind y JS sin frameworks" |
| **Tarea**        | ¿Qué tiene que hacer?            | "Revisa esta función"                         |
| **Formato**      | ¿Cómo quiero la respuesta?       | "Tabla con línea, problema y solución"        |
| **Restricciones**| ¿Qué no debe hacer?              | "No uses librerías externas"                  |

---

## 1. Prompts con rol

### 1.1 Revisor de código

```text
Actúa como un desarrollador senior que revisa el código de un junior.
Contexto: app de tareas en JavaScript vanilla que guarda los datos en
LocalStorage. Revisa el siguiente código y devuelve una tabla con:
problema, gravedad (alta/media/baja) y cómo solucionarlo. Sé directo y
no reescribas el archivo entero, solo las partes que cambian.

[código]
```

Resultado obtenido: **[Rellenar]**

### 1.2 Experto en accesibilidad

```text
Actúa como experto en accesibilidad web (WCAG 2.2). Analiza este HTML y
dime qué problemas tendría una persona que navega solo con teclado o con
lector de pantalla. Ordena los problemas de más a menos importante.

[código HTML]
```

Resultado obtenido: **[Rellenar]**

### 1.3 Profesor

```text
Actúa como profesor de programación. Explícame este fragmento de código
línea a línea, como si tuviera conocimientos básicos de JavaScript.
Al final hazme 3 preguntas para comprobar que lo he entendido.

[código]
```

Resultado obtenido: **[Rellenar]**

---

## 2. Few-shot prompting

La técnica *few-shot* consiste en dar al modelo **varios ejemplos resueltos** antes de la tarea, para que copie el formato y el estilo exactos.

### 2.1 Mensajes de commit (Conventional Commits)

```text
Genera mensajes de commit en español siguiendo estos ejemplos.

Cambio: he añadido un botón para borrar todas las tareas completadas
Commit: feat: añade botón para borrar las tareas completadas

Cambio: el filtro de pendientes mostraba también las completadas
Commit: fix: corrige el filtro de tareas pendientes

Cambio: he cambiado los colores de los botones de filtro
Commit: style: actualiza los colores de los filtros

Cambio: he añadido una barra de búsqueda que filtra las tareas por título
Commit:
```

Resultado obtenido: **[Rellenar]**

### 2.2 Casos de prueba

```text
Genera casos de prueba para funciones de TaskFlow con este formato.

Función: getStats(tasks)
| Entrada | Resultado esperado |
| [] | { total: 0, completed: 0, pending: 0, progress: 0 } |
| [{ completed: true }, { completed: false }] | { total: 2, completed: 1, pending: 1, progress: 50 } |

Función: searchTasks(tasks, query)
```

Resultado obtenido: **[Rellenar]**

---

## 3. Otras técnicas

### 3.1 Pedir que razone antes de responder

```text
Antes de escribir código, explica en 3 o 4 puntos cómo vas a resolver
el problema y qué casos límite hay. Después escribe el código.

Problema: [descripción]
```

### 3.2 Pedir alternativas

```text
Dame 3 formas distintas de implementar [funcionalidad] en JavaScript,
con ventajas e inconvenientes de cada una, y dime cuál elegirías para
una app pequeña sin frameworks.
```

## Conclusiones

**[Rellenar]**: qué técnica te ha dado mejores resultados y qué has aprendido sobre cómo escribir prompts.
