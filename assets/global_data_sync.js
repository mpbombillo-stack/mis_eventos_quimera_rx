/**
 * Mis Eventos RX by Quimera - Sincronizador Global de Datos y Estado Limpio
 * Verifica si hay eventos activos en la aplicación. Si la base de datos está limpia (0 eventos),
 * oculta o vacía dinámicamente los datos de demostración fijos en los módulos 3, 4, 5, 7 y 8,
 * mostrando el estado limpio con opción de 'Cargar Eventos Reales GIC-SGP-FR-050'.
 */

function getSystemEventsCount() {
  const local = localStorage.getItem('quimera_clinical_events');
  if (local === null) return 0;
  try {
    const parsed = JSON.parse(local);
    return Array.isArray(parsed) ? parsed.length : 0;
  } catch(e) {
    return 0;
  }
}

function checkAndSyncEmptyState() {
  const count = getSystemEventsCount();
  const isClean = (count === 0);

  // 1. Modulo 3: Análisis Causal (Londres / Naranjo / Clavien)
  const caseHeaderBadge = document.querySelector('.bg-surface\\/15 .font-code.text-critical');
  const secNavPatient = document.querySelector('nav .text-on-surface');
  const viewLondres = document.getElementById('view-londres');

  if (caseHeaderBadge && isClean) {
    caseHeaderBadge.innerText = 'Sin caso seleccionado (0)';
    caseHeaderBadge.className = 'font-code text-xs font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded';
  }
  if (secNavPatient && isClean) {
    secNavPatient.innerHTML = 'Paciente: <strong class="font-bold text-slate-400">Sin caso activo</strong>';
    const sucesoEl = secNavPatient.parentElement?.querySelector('.text-critical');
    if (sucesoEl) sucesoEl.innerText = 'Ninguno';
  }

  // Si está limpio en Módulo 3, mostrar banner de estado vacío sobre Londres
  if (viewLondres && isClean && !document.getElementById('m3-empty-alert')) {
    const alertBox = document.createElement('div');
    alertBox.id = 'm3-empty-alert';
    alertBox.className = 'xl:col-span-4 p-6 bg-slate-900 border border-slate-700 rounded-xl text-center space-y-3 my-2';
    alertBox.innerHTML = `
      <div class="inline-flex p-3 rounded-full bg-cyan-950 text-cyan-400 mb-1">
        <span class="material-symbols-outlined text-3xl">folder_off</span>
      </div>
      <h3 class="text-base font-bold text-white">No hay casos en investigación causal</h3>
      <p class="text-xs text-slate-300 max-w-xl mx-auto">
        La aplicación se encuentra en estado limpio (0 registros). Puede cargar los 802 eventos reales del formato institucional GIC-SGP-FR-050 o ingresar un nuevo caso desde el Asistente de Reporte.
      </p>
      <div class="pt-2 flex items-center justify-center gap-3">
        <a href="/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/wizard-reporte/WizardReporte.html" class="px-3.5 py-2 bg-primary text-white rounded text-xs font-bold hover:bg-primary/90 flex items-center gap-1.5 shadow-sm">
          <span class="material-symbols-outlined text-[16px]">add_circle</span>
          <span>Crear Nuevo Reporte</span>
        </a>
        <button type="button" onclick="cargarEventosRealesDesdeCualquierPantalla()" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-bold flex items-center gap-1.5 shadow-sm">
          <span class="material-symbols-outlined text-[16px]">upload_file</span>
          <span>Cargar 802 Eventos Reales GIC-SGP-FR-050</span>
        </button>
      </div>
    `;
    viewLondres.prepend(alertBox);
  }

  // 2. Modulo 4: PHVA
  const kanbanPhvaCards = document.querySelectorAll('.grid.grid-cols-1.md\\:grid-cols-2.xl\\:grid-cols-4 > div .space-y-3');
  if (kanbanPhvaCards.length && isClean) {
    kanbanPhvaCards.forEach(c => {
      c.innerHTML = `
        <div class="h-32 flex flex-col items-center justify-center text-center p-3 border border-dashed border-outline-variant/60 rounded-md text-on-surface-variant/60">
          <span class="material-symbols-outlined text-xl mb-1">checklist</span>
          <span class="text-xs">Sin planes en esta fase</span>
        </div>
      `;
    });
  }

  // 3. Modulo 5: Radar NLP y Brotes IAAS
  const tableIaas = document.querySelector('table tbody');
  if (tableIaas && window.location.pathname.includes('radar-nlp') && isClean) {
    tableIaas.innerHTML = `
      <tr>
        <td colspan="6" class="p-8 text-center text-slate-400 text-xs">
          <span class="material-symbols-outlined text-3xl text-slate-500 block mb-1">biotech</span>
          Sin alertas activas de brotes IAAS (Base de datos limpia)
        </td>
      </tr>
    `;
  }

  // 4. Modulo 7: Comité Power BI
  const tablaComite = document.querySelector('#table-eventos-comite, table tbody');
  if (tablaComite && window.location.pathname.includes('comite-powerbi') && isClean) {
    tablaComite.innerHTML = `
      <tr>
        <td colspan="7" class="p-8 text-center text-on-surface-variant text-xs">
          <span class="material-symbols-outlined text-3xl block mb-1">query_stats</span>
          No hay eventos pendientes de presentación en Comité (0 registros)
        </td>
      </tr>
    `;
  }

  // 5. Modulo 8: Ciberseguridad AuditLog
  const auditContainer = document.querySelector('.font-mono.text-xs.space-y-2');
  if (auditContainer && window.location.pathname.includes('ciberseguridad-audit') && isClean) {
    auditContainer.innerHTML = `
      <div class="text-slate-400 py-4 text-center">
        [AuditLog inicializado] No existen modificaciones ni transacciones registradas.
      </div>
    `;
  }
}

function cargarEventosRealesDesdeCualquierPantalla() {
  if (window.EVENTOS_INSTITUCIONALES_GIC_SGP && window.EVENTOS_INSTITUCIONALES_GIC_SGP.length) {
    localStorage.setItem('quimera_clinical_events', JSON.stringify(window.EVENTOS_INSTITUCIONALES_GIC_SGP));
    alert("✅ Se cargaron exitosamente los 802 eventos reales del formato institucional GIC-SGP-FR-050.");
    window.location.reload();
  } else {
    // Si aún no está cargado el script, cargarlo dinámicamente
    const s = document.createElement('script');
    s.src = '/assets/eventos_institucionales_gic_sgp.js';
    s.onload = () => {
      localStorage.setItem('quimera_clinical_events', JSON.stringify(window.EVENTOS_INSTITUCIONALES_GIC_SGP));
      alert("✅ Se cargaron exitosamente los 802 eventos reales del formato institucional GIC-SGP-FR-050.");
      window.location.reload();
    };
    document.head.appendChild(s);
  }
}

document.addEventListener('DOMContentLoaded', checkAndSyncEmptyState);
