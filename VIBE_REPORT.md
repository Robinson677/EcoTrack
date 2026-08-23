# Vibe Report — EcoTrack

## 1. Configuración de las reglas del agente

Para este proyecto configuré Cursor como entorno principal de desarrollo, definiendo un archivo `.cursorrules` que actúa como la "personalidad" del agente antes de escribir una sola línea de código. En ese archivo especifiqué:

- **Rol**: le pedí a la IA que actuara como ingeniero de software senior, arquitecto y diseñador UX/UI a la vez, para que sus respuestas no fueran solo "código que funciona" sino decisiones de arquitectura razonadas.
- **Stack y restricciones técnicas**: Next.js, TypeScript, React y Tailwind, sin dependencias innecesarias y sin depender de APIs externas para el cálculo principal de CO2.
- **Arquitectura modular obligatoria**: separar UI, lógica de negocio, parser de lenguaje natural, tipos, constantes y utilidades, evitando que toda la lógica quedara amontonada en un solo componente.
- **Manejo de errores y comportamiento del agente**: le di permiso explícito para crear/modificar archivos, instalar dependencias y depurar por sí mismo, con la instrucción de no detenerse en el primer error ni limitarse a explicarlo, sino corregirlo.

Esto convirtió al `.cursorrules` en una especie de contrato de trabajo con la IA: en vez de repetir el contexto en cada prompt, el agente ya "sabía" qué se esperaba de él.

## 2. Dificultades al delegar el código a la IA

La principal dificultad no fue de código sino de infraestructura: había planeado usar Replit como entorno de despliegue rápido, tal como pedía la guía, pero al intentarlo me encontré con que la cuenta ya tenía el límite de tokens agotado y el reinicio tardaba un mes completo. Esto me obligó a replantear el flujo de trabajo en plena ejecución: en lugar de descartar el avance ya hecho en Cursor, decidí llevar el código subido a GitHub y usar v0 como entorno complementario de generación/despliegue para cerrar el laboratorio sin perder lo construido.

A nivel de "vibe coding" puro, la mayor dificultad fue resistir la tentación de corregir errores manualmente. Cuando el agente proponía una solución que no era exactamente la que yo habría escrito, tuve que aprender a describir el problema con más precisión en el prompt en lugar de "arreglarlo yo mismo por atrás", que es justamente la disciplina que pide la metodología.

## 3. De escribir código a orquestar una visión

Pasar de programar línea por línea a redactar reglas y prompts cambia por completo el tipo de esfuerzo mental. Ya no pienso en sintaxis, sino en intención: qué debe entender el usuario, qué debe validar el sistema, qué estructura debe tener el proyecto. Es un rol más cercano al de un director de producto que revisa y ajusta el trabajo de un equipo, que al de un desarrollador escribiendo cada función.

También es un cambio incómodo al principio, porque se pierde el control línea por línea del código, y hay que aprender a confiar en el agente mientras se mantiene una supervisión crítica de sus decisiones de arquitectura. Al final, la velocidad ganada es notable: lo que normalmente tomaría horas de configuración y boilerplate se resolvió en minutos, dejando más tiempo para pensar en el producto (EcoTrack) que en la mecánica de escribirlo.
