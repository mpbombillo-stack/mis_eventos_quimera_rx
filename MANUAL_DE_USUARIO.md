# Manual del Usuario — Mis Eventos RX by Quimera — Gestión de Eventos Adversos

**Versión:** 1.0.0  
**Marco Normativo:** SOGCS (Resolución 3100 de 2019, Resolución 256 de 2016, Circular 030/012, Ley Estatutaria 1581 de Protección de Datos Personales, Protocolo de Londres, Taxonomía OMS / Uppsala Monitoring Centre).  
**URL de Acceso Local:** [http://localhost:3030](http://localhost:3030)

---

## 1. Introducción y Enfoque de Seguridad
La plataforma está diseñada bajo los principios de la **Cultura Justa (No Punitiva)** y confidencialidad asistencial. Cada incidente o evento adverso reportado recibe un código inmutable (ej. `TRZ-2026-00084`) y aplica seudonimización asistencial automática (`J.P.P.`) para proteger la identidad del paciente y del reportante mientras se gestiona la seguridad clínica.

---

## 2. Mapa y Funcionamiento de Cada Menú / Módulo

### Módulo 1: Triaje & KPIs (Dashboard de Seguridad)
- **Ruta:** [`/dashboard-triaje/DashboardTriaje.html`](http://localhost:3030/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/dashboard-triaje/DashboardTriaje.html)
- **Objetivo:** Monitoreo operativo en tiempo real del estado de seguridad institucional.
- **Funcionalidades Clave:**
  - **Semaforización por Severidad:** Leve (Verde), Moderado (Naranja), Severo (Rojo Centinela con reloj de 72h).
  - **Reloj Regresivo Inmutable:** Para eventos centinela (SLA normativo de 72 horas para inicio formal de investigación).
  - **Bandeja de Entrada de Triaje:** Clasificación rápida: Evento Adverso Prevenible, No Prevenible, Incidente o Complicación.
  - **Filtros Asistenciales:** Filtrado por sede, servicio (UCI, Cirugía, Urgencias, Hospitalización) y rangos de fechas.

### Módulo 2: Wizard Reporte Estructurado (3 Pasos)
- **Ruta:** [`/wizard-reporte/WizardReporte.html`](http://localhost:3030/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/wizard-reporte/WizardReporte.html)
- **Objetivo:** Registro estandarizado y ágil de eventos e incidentes clínicos a pie de cama o puesto de enfermería.
- **Flujo en 3 Pasos:**
  1. **Paso 1 - Datos del Evento:** Fecha/hora del suceso, servicio hospitalario, cama y datos del paciente seudonimizados.
  2. **Paso 2 - Tipificación y Factores:** Selección del tipo de evento (medicación, caídas, UPP, flebitis, equipos médicos, hemoderivados) y factores desencadenantes.
  3. **Paso 3 - Medidas Inmediatas y Confirmación:** Registro de barreras inmediatas aplicadas, alerta a médico tratante, entrega de código trazador único (`TRZ-XXXX`).

### Módulo 3: Análisis Causal (Protocolo de Londres / OMS / UMC)
- **Ruta:** [`/analisis-causal/AnalisisCausal.html`](http://localhost:3030/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/analisis-causal/AnalisisCausal.html)
- **Objetivo:** Investigación a profundidad de causas raíz sin búsqueda de culpables individuales, identificando fallas en las defensas del sistema.
- **Funcionalidades Clave:**
  - **Árbol de Factores Contributivos de Londres:** Organización causal en 7 dimensiones (Paciente, Tarea/Tecnología, Individuo, Equipo de Trabajo, Ambiente/Entorno, Organización y Gerencia, Contexto Institucional).
  - **Algoritmo de Naranjo / UMC:** Evaluación de causalidad en Farmacovigilancia (Definida, Probable, Posible, Dudosa).
  - **Diagrama de Ishikawa y 5 Porqués interactivos:** Para el comité técnico de seguridad.

### Módulo 4: Ciclo PHVA & Planes de Mejora
- **Ruta:** [`/ciclo-phva/CicloPHVA.html`](http://localhost:3030/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/ciclo-phva/CicloPHVA.html)
- **Objetivo:** Cierre efectivo del ciclo de calidad mediante acciones correctivas, preventivas y de mejora continua.
- **Funcionalidades Clave:**
  - **Tablero Kanban PHVA:** Fases *Planear* (formulación de acciones), *Hacer* (implementación y asignación de responsables), *Verificar* (auditorías y medición de adherencia) y *Actuar* (estandarización en protocolos).
  - **Monitoreo de Barreras de Seguridad:** Verificación de barreras humanas, tecnológicas y físicas.

### Módulo 5: Radar NLP & Brotes IAAS
- **Ruta:** [`/radar-nlp/RadarNLP.html`](http://localhost:3030/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/radar-nlp/RadarNLP.html)
- **Objetivo:** Vigilancia epidemiológica proactiva e inteligencia sobre notas de enfermería e historias clínicas.
- **Funcionalidades Clave:**
  - **Motor NLP Clínico:** Detección automática de términos de riesgo no reportados (flebitis, caídas, extravasación, úlceras).
  - **Mapa de Brotes de IAAS:** Alertas tempranas de gérmenes multirresistentes en UCI y pabellones quirúrgicos.
  - **Integración SIVIGILA / INS:** Notificación formal de infecciones asociadas a la atención en salud.

### Módulo 6: Parametrización & Configuración del Sistema (RBAC)
- **Ruta:** [`/parametrizacion-rbac/ParametrizacionRBAC.html`](http://localhost:3030/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/parametrizacion-rbac/ParametrizacionRBAC.html)
- **Objetivo:** Administración general, configuración institucional, reglas clínicas y control de acceso.
- **Funcionalidades Clave:**
  - **Umbrales Clínicos:** Calibración de escalas (Downton $\ge 3$, Braden $\le 12$, etc.).
  - **Catálogos Oficiales:** Sincronización con CIE-10/CIE-11, Vademécum ATC/DCI e inventario INVIMA.
  - **Panel de Configuración del Sistema:** Tiempos de SLA centinela (72h), correos del comité, seudonimización estricta y tiempos de inactividad de sesión.
  - **Matriz de Roles y Permisos (RBAC):** Asistencial, Farmacovigilancia, Calidad, Epidemiología y Administrador, con autenticación multifactor (MFA/FIDO2).

### Módulo 7: Consola Comité 1-Click Power BI / SISPRO
- **Ruta:** [`/comite-powerbi/ComitePowerBI.html`](http://localhost:3030/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/comite-powerbi/ComitePowerBI.html)
- **Objetivo:** Generación de tableros ejecutivos para comités de seguridad y reportes obligatorios a entes de control.
- **Funcionalidades Clave:**
  - **Paquete de Comité 1-Click:** Exportación de minutas, actas y presentaciones consolidadas del mes.
  - **Estructuras SISPRO / MinSalud:** Generación de archivos planos y exportables normativos para la Circular 030 / Res. 256.

### Módulo 8: Ciberseguridad & Audit Log
- **Ruta:** [`/ciberseguridad-audit/CiberseguridadAudit.html`](http://localhost:3030/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/ciberseguridad-audit/CiberseguridadAudit.html)
- **Objetivo:** Auditoría de seguridad técnica y cumplimiento de la Ley 1581 (Habeas Data).
- **Funcionalidades Clave:**
  - **Registro de Auditoría Inmutable:** Registro con timestamp, usuario, IP y acción sobre registros clínicos.
  - **Alertas de Seguridad:** Intentos de acceso denegado, exportaciones masivas de datos y cambios en permisos críticos.

---

## 3. Guía de Uso Rápido (Paso a Paso)

```mermaid
flowchart LR
    A["1. Suceso Clínico"] --> B["2. Reporte en Wizard (Módulo 2)"]
    B --> C["3. Triaje y Clasificación (Módulo 1)"]
    C --> D{"¿Es Evento Severo / Centinela?"}
    D -- "Sí (72h SLA)" --> E["4. Análisis Causal Londres (Módulo 3)"]
    D -- "No (Incidente)" --> F["5. Plan de Mejora PHVA (Módulo 4)"]
    E --> F
    F --> G["6. Comité y Reporte SISPRO (Módulo 7)"]
```

1. **Si ocurre un suceso:** Ingrese a **Wizard Reporte**, complete los 3 pasos y conserve el código trazador.
2. **Revisión por Calidad:** Desde **Triaje & KPIs**, el gestor evalúa la severidad y confirma si requiere Protocolo de Londres.
3. **Investigación:** En **Análisis Causal**, el equipo interdisciplinario documenta los factores contributivos organizacionales.
4. **Mejora:** En **Ciclo PHVA**, se crean las acciones preventivas y se audita su cumplimiento.
5. **Comité:** El gestor de calidad genera en **Comité 1-Click** el consolidado mensual institucional.
