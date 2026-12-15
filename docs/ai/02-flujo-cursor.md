# Flujo de trabajo con Cursor

[Cursor](https://cursor.com) es un editor de código basado en VS Code que integra la IA directamente en el editor: autocompletado, chat con el contexto del proyecto, edición del código seleccionado y un agente capaz de modificar varios archivos a la vez.

## Instalación

```powershell
winget install --id Anysphere.Cursor -e --source winget
```

Al abrirlo por primera vez permite **importar la configuración y las extensiones de VS Code**, así que el entorno queda igual que el que ya usaba.

- Plan utilizado: **[Rellenar]**
- Modelo de IA seleccionado: **[Rellenar]**

## Interfaz

| Zona                   | Para qué sirve                                                                 |
| ---------------------- | ------------------------------------------------------------------------------ |
| Editor                 | Igual que VS Code. Muestra sugerencias de autocompletado en gris (se aceptan con `Tab`) |
| Panel lateral de IA    | Chat con dos modos principales: **Ask** (solo responde) y **Agent** (puede editar archivos y ejecutar comandos) |
| Edición inline         | Cuadro de texto encima del código seleccionado para pedir un cambio concreto   |
| Revisión de cambios    | Los cambios propuestos se muestran como un diff que se acepta o se rechaza     |

> En versiones anteriores de Cursor el modo multiarchivo se llamaba **Composer**. Hoy esa función está dentro del modo **Agent** del panel lateral.

## Atajos de teclado (Windows)

| Atajo              | Acción                                                     |
| ------------------ | ---------------------------------------------------------- |
| `Tab`              | Aceptar la sugerencia de autocompletado                    |
| `Esc`              | Rechazar la sugerencia                                     |
| `Ctrl + K`         | Edición inline sobre el código seleccionado                |
| `Ctrl + I` / `Ctrl + L` | Abrir o cerrar el panel lateral de IA                 |
| `Ctrl + .`         | Menú de modos (Agent, Ask...)                              |
| `Shift + Tab`      | Cambiar entre modos del agente                             |
| `Ctrl + /`         | Cambiar de modelo de IA                                    |
| `Ctrl + Shift + L` | Añadir el código seleccionado al chat                      |
| `Ctrl + E`         | Cambiar a la vista centrada en el agente                   |
| `@`                | Añadir contexto al prompt: `@archivo`, `@carpeta`, `@Web`... |

Atajos anotados de la documentación oficial (cursor.com/docs). Se pueden personalizar con `Ctrl + R` y después `Ctrl + S`.

---

## Práctica 1: chat contextual (modo Ask)

**Prompt:**

```text
@app.js Explícame paso a paso qué ocurre desde que el usuario pulsa
"Añadir tarea" hasta que la tarea aparece en pantalla y se guarda.
```

- ¿Ha entendido bien el código? **[Rellenar]**
- ¿Ha citado funciones reales del archivo o se ha inventado alguna? **[Rellenar]**
- Captura o resumen: **[Rellenar]**

## Práctica 2: edición inline (`Ctrl + K`)

Seleccionar la función `getStats()` de `public/js/app.js`, pulsar `Ctrl + K` y escribir:

```text
Añade un comentario JSDoc a esta función que describa qué devuelve
y el tipo de cada propiedad.
```

- Resultado: **[Rellenar]**
- ¿Lo has aceptado tal cual o lo has modificado? **[Rellenar]**

## Práctica 3: cambios en varios archivos (modo Agent)

**Prompt:**

```text
En la sección "Mis tareas", junto al título, muestra entre paréntesis
cuántas tareas se están viendo con el filtro actual, por ejemplo
"Mis tareas (3)". Tiene que actualizarse al añadir, borrar o filtrar.
Haz los cambios necesarios en public/index.html y public/js/app.js.
```

- Archivos que ha modificado: **[Rellenar]**
- ¿Ha funcionado a la primera? **[Rellenar]**
- ¿Has tenido que corregir algo? **[Rellenar]**

---

## Mejora de productividad

| Tarea                                   | Sin IA (estimado) | Con Cursor | Observaciones   |
| --------------------------------------- | ----------------- | ---------- | --------------- |
| Entender el flujo de `app.js`           | **[Rellenar]**    | **[Rellenar]** | **[Rellenar]** |
| Documentar una función con JSDoc        | **[Rellenar]**    | **[Rellenar]** | **[Rellenar]** |
| Cambio en varios archivos               | **[Rellenar]**    | **[Rellenar]** | **[Rellenar]** |

## Conclusiones

**[Rellenar]**: qué función de Cursor te ha resultado más útil, cuál menos y en qué casos preferirías no usarla.
