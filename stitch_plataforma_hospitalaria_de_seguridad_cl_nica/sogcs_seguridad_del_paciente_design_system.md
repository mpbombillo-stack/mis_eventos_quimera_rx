---
name: "SOGCS Clinical Safety System"
description: "Sistema de diseño clínico de alta densidad para la gestión integral de seguridad del paciente, análisis causal y vigilancia epidemiológica hospitalaria en Colombia."
---

## Overview

El sistema de diseño SOGCS Clinical Safety System responde a los más altos estándares hospitalarios de Colombia (Sistema Obligatorio de Garantía de Calidad en Salud - SOGCS, Resolución 3100 de 2019, Resolución 256 de 2016, Resolución 4816 de 2008 y Ley Estatutaria 1581 de Protección de Datos Personales). 

La personalidad visual es rigurosa, de alta legibilidad técnica y precisión inmediata. Prioriza la eliminación de la fatiga visual en turnos asistenciales prolongados mediante una base neutra clínica y codificación cromática inequívoca para la alerta temprana:
- **Azul Pizarra Clínico:** Navegación estructural, consistencia institucional y trazabilidad.
- **Verde Seguridad / Preventivo:** Acciones resueltas, barreras seguras y ciclo PHVA efectivo.
- **Naranja Advertencia:** Incidentes clínicos (Near Miss), alertas de plazo de SLA y desvíos moderados.
- **Rojo Centinela / Crítico:** Eventos centinela con reloj regresivo inmutable de 72 horas, alertas de hemovigilancia y brotes de IAAS.

La interfaz implementa de forma transversal la **seudonimización automática asistencial** (ej. "J.P.P.") en cumplimiento estricto del principio de confidencialidad y la Cultura Justa no punitiva, complementada con el **ID Trazador Único inmutable** (ej. TRZ-2026-00084).

## Colors

La paleta cromática utiliza tonos calibrados con relaciones de contraste conformes a WCAG AA (>= 4.5:1 para texto normal y >= 3:1 para componentes interactivos).

- **Primary (Azul Pizarra Clínico):** Representa autoridad técnica, trazabilidad y gobierno de calidad.
- **Secondary (Cian Diagnóstico):** Destinado a marcadores epidemiológicos, analítica y filtros activos.
- **Success (Verde Preventivo):** Barreras de seguridad activas, metas de calidad y acciones verificadas.
- **Warning (Naranja Alerta):** Incidentes near-miss, vencimiento de términos y desvíos operacionales.
- **Critical (Rojo Centinela):** Eventos centinela, incompatibilidad transfusional y brotes epidémicos.

```yaml
colors:
  primary: "#1E3A5F"
  on-primary: "#FFFFFF"
  primary-container: "#E3EEF9"
  on-primary-container: "#0B223D"
  secondary: "#0D6E6E"
  on-secondary: "#FFFFFF"
  secondary-container: "#D1F0EE"
  on-secondary-container: "#043333"
  surface: "#FFFFFF"
  on-surface: "#191C1E"
  surface-variant: "#F1F5F9"
  on-surface-variant: "#475569"
  surface-dim: "#E2E8F0"
  outline: "#94A3B8"
  outline-variant: "#CBD5E1"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#C2410C"
  on-warning: "#FFFFFF"
  warning-container: "#FFEDD5"
  on-warning-container: "#7C2D12"
  critical: "#B91C1C"
  on-critical: "#FFFFFF"
  critical-container: "#FEE2E2"
  on-critical-container: "#7F1D1D"
```

## Typography

Estrategia tipográfica técnica con Google Fonts: **Schibsted Grotesk** para jerarquías y títulos clínicos de alta nitidez, **Lato** para lectura rápida en formularios asistenciales densos y tablas de triaje, y **Source Code Pro** para códigos CIE-10/11, registros SISPRO y códigos de ID Trazador.

```yaml
typography:
  display-lg:
    fontFamily: "Schibsted Grotesk"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Schibsted Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Schibsted Grotesk"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
  headline-lg-mobile:
    fontFamily: "Schibsted Grotesk"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
  headline-md:
    fontFamily: "Schibsted Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
  headline-sm:
    fontFamily: "Schibsted Grotesk"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
  body-lg:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  body-md:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  body-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
  label-lg:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
  label-md:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
  label-sm:
    fontFamily: "Lato"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.25px
  code-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
```

## Layout & Spacing

El diseño implementa una cuadrícula modular fluida para monitores asistenciales y estaciones de enfermería (1280px+ de alta densidad) con escala rítmica de 8px (sub-paso de 4px para micro-chips y badges).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

Enfoque clínico minimalista sin sombras ornamentales excesivas. Se utilizan bordes nítidos de baja luminosidad (`outline-variant`) y fondos contenedores diferenciados (`surface-variant`, `surface-dim`) para separar bloques de datos. En diálogos y menús desplegables se implementa elevación plana sutil para no desviar la atención del diagnóstico clínico.

## Shapes

Esquinas redondeadas compactas que optimizan el espacio en pantalla y garantizan interfaces profesionales de grado médico.

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Micro-interacciones funcionales de respuesta inmediata (< 150ms) en la selección de chips de taxonomía, switches de evitabilidad y apertura de hojas de trabajo de causalidad (Protocolo de Londres / OMS-UMC).

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0, 0, 0.2, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
```

## Voice & Content Strategy

- **Tono:** Clínico, riguroso, asertivo y confidencial. Orientado a la Cultura Justa y el aprendizaje del sistema, sin lenguaje punitivo ni atribución personal.
- **Capitalización:** Formato de oración ("Sentencia") para etiquetas clínicas y títulos de formularios. Acrónimos oficiales en mayúsculas sostenidas: SOGCS, IAAS, CIE-10, SIHEVI, SIVIGILA, AMFE, NCC MERP.
- **Terminología Normativa:** "Indicio de Atención Insegura", "Incidente Clínico (Near Miss)", "Evento Adverso Prevenible / No Prevenible", "Evento Centinela", "Factores Contributivos", "Segunda Víctima".
- **Botones y Acciones:** Expresados con verbos de decisión directa ("Iniciar Triaje", "Radicar Reporte Asistido", "Ejecutar Protocolo de Londres", "Generar Registro Tipo 5 SISPRO").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html`: `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html`: `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html`: `chip-action`, `chip-input`, `chip-with-icon`
- **Table** → `@components/table.html`: `table-standard`, `table-interactive`, `table-selectable`
- **Tabs** → `@components/tabs.html`: `tabs-horizontal`, `tabs-with-icon`
