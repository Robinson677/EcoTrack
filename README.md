# EcoTrack — MVP de Huella de Carbono (Proyecto Integrador: Vibe Coding)

Aplicación web educativa que permite describir actividades diarias en lenguaje natural (ej. *"Hoy comí carne y viajé 20 km en bus"*) y obtener una estimación de emisiones de CO2. Construida como ejercicio académico de **Vibe Coding**: la visión y las reglas se definieron primero, y la implementación fue delegada casi por completo a agentes de IA (Cursor Agent, v0).

## 🔗 Enlaces

- **Repositorio:** https://github.com/Robinson677/EcoTrack
- **Demo en vivo:** https://ecotrack-ak.vercel.app

## 🧰 Stack

Next.js · React · TypeScript · Tailwind CSS. Sin APIs externas ni API keys para el cálculo principal, tal como exigía el `.cursorrules`.

## 🗂️ Dónde está cada entregable en el repositorio

| Entregable | Ubicación |
|---|---|
| Reglas del agente | [`.cursorrules`](./.cursorrules) (raíz) |
| Reflexión / Vibe Report | [`VIBE_REPORT.md`](./VIBE_REPORT.md) (raíz) |
| Lógica de cálculo de CO2 | `src/lib/calculator/carbonCalculator.ts` |
| Factores de emisión | `src/lib/constants/emissionFactors.ts` |
| Diccionario de actividades/palabras clave | `src/lib/constants/activityKeywords.ts` |
| Parser de lenguaje natural | `src/lib/parser/naturalLanguageParser.ts` |
| Tipos TypeScript | `src/types/carbon.ts`, `src/types/css.d.ts` |
| Componentes de interfaz | `src/components/` (ej. `Header.tsx`) |
| Utilidades de formato | `src/lib/utils/format.ts` |
| Script de prueba manual del calculador | `scripts/test-calculator.ts` |
| Configuración de despliegue (legada, sin usar) | `.replit` — quedó del intento inicial en Replit, el despliegue final fue vía v0 → Vercel |

## 🖥️ Flujo de trabajo (Vibe Coding)

1. **Reglas del agente:** se definió `.cursorrules` con el rol, stack, arquitectura modular obligatoria, reglas de manejo de errores y checklist de calidad, antes de escribir cualquier código.
2. **Prompt maestro:** desde el Agent de Cursor (`Ctrl+I`) se entregó un prompt de arquitectura completo — objetivo del producto, estructura visual, especificación exacta del parser en español, tabla de factores de emisión, casos de prueba y checklist final — pidiéndole a Cursor construir el proyecto directamente en el workspace, sin explicaciones intermedias.
3. **Construcción autónoma:** Cursor inicializó el proyecto Next.js, instaló dependencias, creó la estructura modular (componentes, parser, calculador, constantes, tipos), configuró Tailwind y validó el build (`npm run build`) verificando tipos y generación de páginas sin errores.
4. **Intento fallido en Replit:** al intentar desplegar, el agente de Replit inició por su cuenta una migración no solicitada de Next.js hacia Vite y se quedó sin créditos a mitad del proceso, dejando el Repl en un estado mixto. Se decidió **no depender de Replit**, ya que el repositorio en GitHub conservaba intacto el proyecto Next.js funcional.
5. **Despliegue con v0:** se importó el repositorio de GitHub directamente en v0, se resolvió un aviso de `Vercel GitHub App access required` autorizando el acceso, y se desplegó a Vercel desde ahí.
6. **Verificación final:** el resultado en producción es idéntico al probado en local.

## 🧪 Ejemplo funcional verificado

**Input:** `"Hoy comí carne y viajé 20 km en bus"`

**Resultado:** `4.50 kg CO2` → Viaje en bus (20 km): 2.00 kg CO2 + Consumo de carne (1 porción): 2.50 kg CO2

Verificado tanto en `localhost:3000` (Cursor) como en `https://ecotrack-ak.vercel.app` (producción), con resultados idénticos.

## 🖼️ Capturas

![Cursor y la app desplegada operando en conjunto](docs/screenshots/cursor-y-despliegue.png)
*Izquierda: la app corriendo en producción (Vercel). Derecha: Cursor con el explorador de archivos del proyecto y la app corriendo en local — mismo resultado en ambos entornos.*

![Vibe Report versionado en el repositorio](docs/screenshots/vibe-report-en-editor.png)
*El documento `VIBE_REPORT.md` versionado dentro del proyecto, editado directamente en Cursor.*

## 🚧 Dificultades principales (resumen)

- Reemplazar Replit por v0 a mitad del laboratorio por falta de créditos/tokens.
- Contener una migración automática no deseada de Next.js a Vite iniciada por el agente de Replit.
- Resolver un bloqueo de permisos entre v0 y GitHub (`Vercel GitHub App access required`) antes de poder generar el preview y desplegar.

La reflexión completa sobre estas dificultades y el cambio de mentalidad de "escribir código" a "orquestar una visión" está en [`VIBE_REPORT.md`](./VIBE_REPORT.md).

## ✅ Estado de los entregables

- [x] Repositorio funcional en GitHub
- [x] Archivo `.cursorrules`
- [x] Vibe Report (`VIBE_REPORT.md`)
- [x] Captura de los entornos operando en conjunto
- [x] Aplicación desplegada y accesible públicamente
