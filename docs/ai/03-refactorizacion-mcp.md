# Refactorización, validaciones y servidores MCP

## 1. Refactorización de TaskFlow

**[Rellenar al terminar la refactorización]**: qué funciones se han reorganizado, por qué y cómo ha ayudado la IA.

| Antes | Después | Motivo |
| ----- | ------- | ------ |
| **[Rellenar]** | **[Rellenar]** | **[Rellenar]** |

## 2. Mejora de las validaciones

**[Rellenar]**: qué se valida ahora (título, datos de LocalStorage...) y cómo se muestran los errores al usuario.

## 3. Documentación con JSDoc

JSDoc es un formato de comentarios (`/** ... */`) que describe qué hace cada función, sus parámetros y lo que devuelve. VS Code y Cursor lo leen y lo muestran al pasar el ratón por encima de la función, y avisan si se le pasa un tipo incorrecto.

```js
/**
 * Calcula las estadísticas de la lista de tareas.
 * @param {Task[]} tasks Lista de tareas.
 * @returns {{ total: number, completed: number, pending: number, progress: number }}
 */
```

**[Rellenar]**: qué funciones se han documentado y si la IA generó bien los tipos.

---

## 4. Servidores MCP

### ¿Qué es MCP?

**MCP (Model Context Protocol)** es un estándar abierto que permite conectar asistentes de IA con herramientas y fuentes de datos externas: el sistema de archivos, GitHub, una base de datos, etc. En lugar de copiar y pegar código en el chat, la IA puede leer los archivos o consultar el repositorio por sí misma a través de un "servidor MCP".

### Configuración en Cursor

Se ha configurado el servidor oficial de **sistema de archivos** (`@modelcontextprotocol/server-filesystem`), limitado a la carpeta del proyecto para que la IA no tenga acceso al resto del ordenador.

En Cursor: **Settings → Tools & MCP → Add Custom MCP**, o creando el archivo `.cursor/mcp.json` en el proyecto:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "C:/Users/erikc/Documents/taskflow"
      ]
    }
  }
}
```

> Si en Windows no arranca, cambiar `"command": "npx"` por `"command": "cmd"` y añadir `"/c", "npx"` al principio de `args`.

Cuando el servidor está activo aparece con un punto verde en la lista de MCP, junto con las herramientas que ofrece (`read_file`, `list_directory`, `search_files`...).

### Consultas realizadas

| Consulta | Herramientas MCP que usó | Resultado |
| -------- | ------------------------ | --------- |
| `Lista la estructura de carpetas del proyecto y explica para qué sirve cada carpeta.` | **[Rellenar]** | **[Rellenar]** |
| `Busca en todos los archivos del proyecto dónde se usa localStorage y resume cómo se guardan los datos.` | **[Rellenar]** | **[Rellenar]** |
| `Compara el README.md con el código real y dime si hay algo documentado que no esté implementado.` | **[Rellenar]** | **[Rellenar]** |

### Conclusiones

**[Rellenar]**: diferencia entre preguntar con el código pegado y preguntar con acceso MCP.
