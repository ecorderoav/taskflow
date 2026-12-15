# IA en el flujo de desarrollo de TaskFlow

Documentación de la **Fase 2** del Bootcamp: integración de herramientas de inteligencia artificial en el desarrollo de TaskFlow.

El objetivo no es que la IA "haga el proyecto", sino aprender a usarla como herramienta de trabajo: saber qué pedirle, comprobar lo que devuelve y decidir cuándo aporta y cuándo no.

## Índice

| Archivo                                                          | Contenido                                                        |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| [01-comparativa-asistentes.md](01-comparativa-asistentes.md)     | ChatGPT frente a Claude: conceptos, detección de errores y generación de código |
| [02-flujo-cursor.md](02-flujo-cursor.md)                         | Flujo de trabajo con Cursor: chat, edición inline, agente y atajos |
| [03-refactorizacion-mcp.md](03-refactorizacion-mcp.md)           | Refactorización de TaskFlow, validaciones, JSDoc y servidores MCP |
| [04-prompts.md](04-prompts.md)                                   | Biblioteca de prompts: roles, few-shot y plantillas               |
| [05-experimentos.md](05-experimentos.md)                         | Experimentos: resolver problemas con y sin IA                     |
| [06-reflexion.md](06-reflexion.md)                               | Reflexión final: riesgos, beneficios y Copilot frente a Cursor    |
| [experimentos/](experimentos/)                                   | Código usado en los experimentos                                 |

## Herramientas utilizadas

| Herramienta      | Uso en esta fase                                              |
| ---------------- | ------------------------------------------------------------- |
| ChatGPT          | Asistente conversacional para la comparativa                  |
| Claude           | Asistente conversacional para la comparativa                  |
| Cursor           | Editor con IA integrada (chat, edición inline y agente)       |
| GitHub Copilot   | Asistente de IA dentro de VS Code, para compararlo con Cursor |
| Servidor MCP     | Dar a la IA acceso al sistema de archivos del proyecto        |

## Metodología

Para cada prueba se guarda:

1. **El prompt exacto** que se ha usado.
2. **Un resumen de la respuesta** (no la respuesta entera, para que la documentación sea legible).
3. **La evaluación**: si la respuesta era correcta, si había que corregirla y cuánto tiempo ha ahorrado.
4. **La conclusión**: qué se ha aprendido de la prueba.

Todo el código generado con IA se ha revisado y probado antes de añadirlo al proyecto.
