# Comparativa de asistentes: ChatGPT frente a Claude

## Configuración

| Asistente | Plan            | Modelo usado          | Fecha de las pruebas |
| --------- | --------------- | --------------------- | -------------------- |
| ChatGPT   | **[Rellenar]**  | **[Rellenar]**        | **[Rellenar]**       |
| Claude    | **[Rellenar]**  | **[Rellenar]**        | **[Rellenar]**       |

Para que la comparación sea justa, se ha enviado **exactamente el mismo prompt** a los dos asistentes, cada uno en una conversación nueva.

## Criterios de evaluación

Cada respuesta se puntúa de 1 a 5 en:

- **Precisión**: ¿es correcta? ¿se inventa algo?
- **Claridad**: ¿se entiende a la primera?
- **Calidad del código**: ¿es limpio, legible y funciona?
- **Contexto**: ¿explica el porqué, avisa de casos límite?

---

## Experimento 1: explicación de conceptos técnicos

### Prompts utilizados

```text
Prompt 1.1
Explícame qué es la delegación de eventos en JavaScript, por qué es útil
en una lista de tareas que se genera dinámicamente y pon un ejemplo corto.
```

```text
Prompt 1.2
¿Qué diferencias hay entre localStorage, sessionStorage y las cookies?
¿Cuál usarías para guardar las tareas de una app de tareas y por qué?
```

```text
Prompt 1.3
¿Por qué es peligroso usar innerHTML con texto que escribe el usuario?
¿Qué alternativa segura hay?
```

### Resultados

| Prompt | ChatGPT (resumen)  | Claude (resumen)   | Mejor respuesta y por qué |
| ------ | ------------------ | ------------------ | ------------------------- |
| 1.1    | **[Rellenar]**     | **[Rellenar]**     | **[Rellenar]**            |
| 1.2    | **[Rellenar]**     | **[Rellenar]**     | **[Rellenar]**            |
| 1.3    | **[Rellenar]**     | **[Rellenar]**     | **[Rellenar]**            |

---

## Experimento 2: detección de errores en código

Se ha preparado el archivo [experimentos/codigo-con-errores.js](experimentos/codigo-con-errores.js), una versión de la lógica de TaskFlow con **6 errores introducidos a propósito**. Se pega el archivo entero en cada asistente con este prompt:

```text
Prompt 2
Revisa este código JavaScript de una app de tareas. Encuentra todos los
errores (bugs, problemas de seguridad y casos que harían fallar la app).
Para cada uno indica la línea, qué falla y cómo corregirlo.

[pegar aquí el contenido de codigo-con-errores.js]
```

### Errores introducidos (solución)

| #  | Función         | Error                                                                                     |
| -- | --------------- | ----------------------------------------------------------------------------------------- |
| 1  | `loadTasks`     | `JSON.parse` sin `try/catch` ni valor por defecto: si no hay datos devuelve `null` y la app falla |
| 2  | `addTask`       | `title.length = 0` es una asignación, no una comparación (en modo estricto lanza un error) |
| 3  | `deleteTask`    | `indexOf(id)` busca un texto en un array de objetos, devuelve `-1` y `splice(-1, 1)` borra la última tarea |
| 4  | `getFiltered`   | El filtro "pendientes" devuelve las completadas (falta el `!`)                            |
| 5  | `getProgress`   | División entre cero cuando no hay tareas: devuelve `NaN`                                   |
| 6  | `renderTask`    | Usa `innerHTML` con el título del usuario: vulnerable a XSS                               |

### Resultados

| #  | ¿Lo detecta ChatGPT? | ¿Lo detecta Claude? |
| -- | -------------------- | ------------------- |
| 1  | **[Rellenar]**       | **[Rellenar]**      |
| 2  | **[Rellenar]**       | **[Rellenar]**      |
| 3  | **[Rellenar]**       | **[Rellenar]**      |
| 4  | **[Rellenar]**       | **[Rellenar]**      |
| 5  | **[Rellenar]**       | **[Rellenar]**      |
| 6  | **[Rellenar]**       | **[Rellenar]**      |
| **Total** | **[Rellenar]** / 6 | **[Rellenar]** / 6 |

¿Alguno de los dos señaló algo que **no** era un error (falso positivo)? **[Rellenar]**

---

## Experimento 3: generar funciones desde lenguaje natural

### Prompts utilizados

```text
Prompt 3.1
Escribe una función en JavaScript llamada searchTasks(tasks, query) que
reciba un array de tareas { id, title, priority, completed } y un texto,
y devuelva las tareas cuyo título contenga ese texto. La búsqueda debe
ignorar mayúsculas, minúsculas y tildes ("reunion" encuentra "Reunión").
Si el texto está vacío, devuelve todas las tareas.
```

```text
Prompt 3.2
Escribe una función sortTasks(tasks) que devuelva una copia del array
ordenada así: primero las pendientes, después las completadas; dentro de
cada grupo, por prioridad (alta, media, baja) y, si empatan, la más
reciente primero (campo createdAt). No debe modificar el array original.
```

### Resultados

| Prompt | Criterio                         | ChatGPT         | Claude          |
| ------ | -------------------------------- | --------------- | --------------- |
| 3.1    | ¿Funciona a la primera?          | **[Rellenar]**  | **[Rellenar]**  |
| 3.1    | ¿Ignora bien las tildes?         | **[Rellenar]**  | **[Rellenar]**  |
| 3.1    | Legibilidad (1-5)                | **[Rellenar]**  | **[Rellenar]**  |
| 3.2    | ¿Funciona a la primera?          | **[Rellenar]**  | **[Rellenar]**  |
| 3.2    | ¿Modifica el array original?     | **[Rellenar]**  | **[Rellenar]**  |
| 3.2    | Legibilidad (1-5)                | **[Rellenar]**  | **[Rellenar]**  |

---

## Puntuación global

| Criterio            | ChatGPT        | Claude         |
| ------------------- | -------------- | -------------- |
| Precisión           | **[Rellenar]** | **[Rellenar]** |
| Claridad            | **[Rellenar]** | **[Rellenar]** |
| Calidad del código  | **[Rellenar]** | **[Rellenar]** |
| Contexto            | **[Rellenar]** | **[Rellenar]** |

## Conclusiones

**[Rellenar]**: en qué destaca cada uno, cuál usarías para cada tipo de tarea y qué errores o limitaciones has encontrado.
