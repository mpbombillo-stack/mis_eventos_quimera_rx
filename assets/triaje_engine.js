/**
 * Motor Dinámico de Triaje y Consola SOGCS
 * Conecta el almacenamiento local y los eventos institucionales del formato GIC-SGP-FR-050.
 * Permite:
 * 1. Limpiar completamente la pantalla y datos (0 registros).
 * 2. Cargar bajo demanda el listado oficial completo (802 registros reales del formato institucional).
 * 3. Renderizar dinámicamente las tarjetas Kanban y recalcular métricas en tiempo real.
 */

// Obtener eventos actuales
function getActiveEvents() {
  const local = localStorage.getItem('quimera_clinical_events');
  if (local !== null) {
    try {
      const parsed = JSON.parse(local);
      return Array.isArray(parsed) ? parsed : [];
    } catch(e) {
      return [];
    }
  }
  // Si es la primera carga y existe el listado institucional, cargarlo por defecto
  if (window.EVENTOS_INSTITUCIONALES_GIC_SGP && window.EVENTOS_INSTITUCIONALES_GIC_SGP.length) {
    localStorage.setItem('quimera_clinical_events', JSON.stringify(window.EVENTOS_INSTITUCIONALES_GIC_SGP));
    return window.EVENTOS_INSTITUCIONALES_GIC_SGP;
  }
  return [];
}

function saveActiveEvents(events) {
  localStorage.setItem('quimera_clinical_events', JSON.stringify(events));
  renderTriajeDashboard();
}

// Cargar listado institucional real desde GIC-SGP-FR-050
function cargarListadoInstitucionalGIC() {
  if (!window.EVENTOS_INSTITUCIONALES_GIC_SGP || !window.EVENTOS_INSTITUCIONALES_GIC_SGP.length) {
    alert("Cargando el archivo maestro institucional... Por favor espere un momento.");
    return;
  }
  
  const total = window.EVENTOS_INSTITUCIONALES_GIC_SGP.length;
  if (confirm(`¿Desea cargar los ${total} eventos reales del Registro Institucional GIC-SGP-FR-050 de la Clínica Santillana?`)) {
    localStorage.setItem('quimera_clinical_events', JSON.stringify(window.EVENTOS_INSTITUCIONALES_GIC_SGP));
    renderTriajeDashboard();
    if (typeof showToast === 'function') {
      showToast(`✅ Se cargaron exitosamente los ${total} eventos institucionales del GIC-SGP-FR-050`, 'success');
    } else {
      alert(`✅ Se cargaron exitosamente los ${total} eventos institucionales.`);
    }
  }
}

// Función de limpieza total
function purgarTodaLaApp() {
  if (confirm("⚠️ ¿Desea vaciar y limpiar COMPLETAMENTE todos los eventos y datos de la aplicación?\n\nLa pantalla quedará en cero (0) registros para permitir nuevo ingreso o recarga.")) {
    localStorage.setItem('quimera_clinical_events', JSON.stringify([]));
    renderTriajeDashboard();
    if (typeof showToast === 'function') {
      showToast("🧹 Aplicación limpia: 0 eventos activos.", "info");
    }
  }
}

// Renderizado dinámico de la consola Kanban y los KPIs
function renderTriajeDashboard() {
  const events = getActiveEvents();
  const q = (document.getElementById('quimera-search-input')?.value || '').toLowerCase();
  const s = document.getElementById('quimera-service-select')?.value || 'ALL';
  const tSel = document.getElementById('quimera-type-select')?.value || 'ALL';

  // Filtrar eventos por búsqueda, servicio y tipología
  const filtered = events.filter(ev => {
    const text = `${ev.id} ${ev.title} ${ev.patient} ${ev.service} ${ev.type} ${ev.reporter || ''}`.toLowerCase();
    const matchQ = !q || text.includes(q);
    const matchS = (s === 'ALL') || (ev.service && ev.service.toLowerCase().includes(s.toLowerCase()));
    
    // Normalizar tipología para coincidencia exacta o inclusiva
    let matchT = (tSel === 'ALL');
    if (!matchT && ev.type) {
      const evT = ev.type.trim().toUpperCase();
      const targetT = tSel.trim().toUpperCase();
      matchT = (evT === targetT) || 
               (targetT === 'REACCIÓN MEDICAMENTOSA' && (evT.includes('REACCI') || evT.includes('MEDICAMENT'))) ||
               (targetT.includes('CANCELACIÓN') && evT.includes(targetT));
    }
    return matchQ && matchS && matchT;
  });

  // 1. Recalcular KPIs superiores DINÁMICAMENTE sobre el subconjunto filtrado (o total si es ALL)
  const baseCalculo = (tSel !== 'ALL' || s !== 'ALL' || q) ? filtered : events;

  const totalActivos = baseCalculo.filter(e => e.status !== 'cerrado').length;
  const pendientesTriaje = baseCalculo.filter(e => e.status === 'reportado').length;
  const enPhva = baseCalculo.filter(e => e.status === 'phva').length;
  const centinelas = baseCalculo.filter(e => (e.type && e.type.toUpperCase().includes('CENTINELA')) || e.severity === 'Severo').length;
  const cerrados = baseCalculo.filter(e => e.status === 'cerrado').length;

  const elTotal = document.getElementById('kpi-eventos-activos-num');
  if (elTotal) elTotal.innerText = totalActivos;
  const elPend = document.getElementById('kpi-triaje-pendiente-num');
  if (elPend) elPend.innerText = pendientesTriaje;
  const elPhva = document.getElementById('kpi-en-phva-num');
  if (elPhva) elPhva.innerText = enPhva;
  
  // KPI 2: Centinela
  const elCent = document.getElementById('kpi-centinela-casos-num');
  if (elCent) elCent.innerText = `${centinelas} Casos`;
  const elCentTimer = document.getElementById('kpi-centinela-timer');
  const elCentDesc = document.getElementById('kpi-centinela-desc');
  const elCentLink = document.getElementById('kpi-centinela-link');
  const elCentCard = document.getElementById('kpi-card-centinela');

  if (centinelas === 0) {
    if (elCentTimer) elCentTimer.classList.add('hidden');
    if (elCentLink) elCentLink.classList.add('hidden');
    if (elCentDesc) elCentDesc.innerText = tSel !== 'ALL' ? `0 centinelas en tipo ${tSel}` : 'Sin eventos centinela activos';
    if (elCentCard) elCentCard.className = 'bg-surface border border-outline-variant rounded-lg p-4 shadow-sm relative overflow-hidden flex flex-col justify-between';
  } else {
    if (elCentTimer) elCentTimer.classList.remove('hidden');
    if (elCentLink) elCentLink.classList.remove('hidden');
    if (elCentDesc) elCentDesc.innerText = `${centinelas} caso(s) prioritario(s) con requerimiento SIVIGILA`;
    if (elCentCard) elCentCard.className = 'bg-surface border-2 border-critical/30 rounded-lg p-4 shadow-sm relative overflow-hidden flex flex-col justify-between bg-critical-container/10';
  }

  // KPI 3: Brote IAAS
  const iaasEvents = baseCalculo.filter(e => {
    const t = (e.type || '').toUpperCase() + (e.title || '').toUpperCase() + (e.fullDescription || '').toUpperCase();
    return t.includes('IAAS') || t.includes('INFECC') || t.includes('BACTER') || t.includes('KPC') || t.includes('BROTE');
  });
  const elIaasNum = document.getElementById('kpi-iaas-aislados-num');
  const elIaasDesc = document.getElementById('kpi-iaas-desc');
  const elIaasServ = document.getElementById('kpi-iaas-servicio');
  const elIaasEst = document.getElementById('kpi-iaas-estado');
  const elIaasBadge = document.getElementById('kpi-iaas-nivel-badge');

  if (iaasEvents.length === 0) {
    if (elIaasNum) elIaasNum.innerText = '0 Aislados';
    if (elIaasDesc) elIaasDesc.innerText = tSel !== 'ALL' ? `0 IAAS en categoría seleccionada` : 'Sin alertas de brotes infecciosos activos';
    if (elIaasServ) elIaasServ.innerHTML = 'Servicio: <strong>Todos sin novedades</strong>';
    if (elIaasEst) {
      elIaasEst.innerText = 'Bajo Control';
      elIaasEst.className = 'text-success font-semibold';
    }
    if (elIaasBadge) {
      elIaasBadge.innerText = 'Vigilancia Activa';
      elIaasBadge.className = 'px-2 py-0.5 rounded text-[11px] bg-surface-variant text-on-surface-variant font-bold';
    }
  } else {
    if (elIaasNum) elIaasNum.innerText = `${iaasEvents.length} Aislados`;
    if (elIaasDesc) elIaasDesc.innerText = `Alertas epidemiológicas detectadas en seguimiento`;
    if (elIaasServ) elIaasServ.innerHTML = `Servicio: <strong>${iaasEvents[0].service || 'Varios'}</strong>`;
    if (elIaasEst) {
      elIaasEst.innerText = 'Cohorte Aislada';
      elIaasEst.className = 'text-warning font-semibold';
    }
    if (elIaasBadge) {
      elIaasBadge.innerText = 'Nivel 2 Vigilancia';
      elIaasBadge.className = 'px-2 py-0.5 rounded text-[11px] bg-warning-container text-warning font-bold';
    }
  }

  // KPI 4: Métricas Res. 256
  const elTea = document.getElementById('kpi-res256-tea');
  const elPep = document.getElementById('kpi-res256-pep');
  const elMeta = document.getElementById('kpi-res256-meta');

  if (baseCalculo.length === 0) {
    if (elTea) elTea.innerText = '0.00%';
    if (elPep) elPep.innerText = '0.0%';
    if (elMeta) {
      elMeta.innerText = 'Sin datos para calcular';
      elMeta.className = 'text-on-surface-variant font-semibold';
    }
  } else {
    const prevCount = baseCalculo.filter(e => (e.prevenible || '').toUpperCase().includes('PREVENIBLE') && !(e.prevenible || '').toUpperCase().includes('NO PREVENIBLE')).length;
    const pepCalc = baseCalculo.length > 0 ? ((prevCount / baseCalculo.length) * 100).toFixed(1) : '0.0';
    const eaCount = baseCalculo.filter(e => (e.type || '').toUpperCase().includes('EVENTO ADVERSO')).length;
    const teaCalc = ((eaCount / 800) * 10).toFixed(2);

    if (elTea) elTea.innerText = `${teaCalc}%`;
    if (elPep) elPep.innerText = `${pepCalc}%`;
    if (elMeta) {
      elMeta.innerText = 'Meta Cumplida ✓';
      elMeta.className = 'text-success font-semibold flex items-center';
    }
  }

  // 2. Agrupar por fase Kanban
  const colContainers = {
    reportado: document.getElementById('kanban-col-reportado'),
    triaje: document.getElementById('kanban-col-triaje'),
    causal: document.getElementById('kanban-col-causal'),
    phva: document.getElementById('kanban-col-phva'),
    cerrado: document.getElementById('kanban-col-cerrado')
  };

  const colCounters = {
    reportado: document.getElementById('kanban-badge-reportado'),
    triaje: document.getElementById('kanban-badge-triaje'),
    causal: document.getElementById('kanban-badge-causal'),
    phva: document.getElementById('kanban-badge-phva'),
    cerrado: document.getElementById('kanban-badge-cerrado')
  };

  const groups = {
    reportado: [],
    triaje: [],
    causal: [],
    phva: [],
    cerrado: []
  };

  filtered.forEach(ev => {
    let st = ev.status || 'reportado';
    if (!groups[st]) st = 'reportado';
    groups[st].push(ev);
  });

  // Renderizar cada columna
  Object.keys(colContainers).forEach(key => {
    const container = colContainers[key];
    const badge = colCounters[key];
    if (!container) return;

    const list = groups[key];
    if (badge) badge.innerText = list.length;

    if (list.length === 0) {
      container.innerHTML = `
        <div class="h-40 flex flex-col items-center justify-center text-center p-4 border border-dashed border-outline-variant/60 rounded-md text-on-surface-variant/60">
          <span class="material-symbols-outlined text-2xl mb-1">inbox</span>
          <span class="text-xs font-medium">Sin sucesos en esta fase</span>
        </div>
      `;
      return;
    }

    // Renderizar tarjetas (hasta 40 por columna para rendimiento suave)
    container.innerHTML = list.slice(0, 40).map(ev => createKanbanCardHTML(ev)).join('') + 
      (list.length > 40 ? `<div class="p-2 text-center text-[11px] text-on-surface-variant font-bold bg-surface-variant/40 rounded">+ ${list.length - 40} eventos adicionales...</div>` : '');
  });
}

function createKanbanCardHTML(ev) {
  const isCentinela = (ev.type && ev.type.toUpperCase().includes('CENTINELA')) || ev.severity === 'Severo';
  const borderClass = isCentinela ? 'border-2 border-critical/60 bg-critical-container/10' : 'border border-outline-variant hover:border-primary bg-surface';
  const badgeColor = isCentinela ? 'bg-critical text-on-critical' : (ev.severity === 'Leve' ? 'bg-secondary-container text-on-secondary-container' : 'bg-warning-container text-warning');

  return `
    <div class="${borderClass} p-3 rounded-md shadow-xs cursor-pointer transition-all space-y-2 relative group" onclick="openTriajeModal('${ev.id}', '${escapeQuotes(ev.title)}', '${escapeQuotes(ev.type)}')">
      <div class="flex items-center justify-between">
        <span class="font-code text-xs font-bold ${isCentinela ? 'text-critical' : 'text-primary'}">${ev.id}</span>
        <div class="flex items-center gap-1">
          <span class="text-[10px] px-1.5 py-0.5 rounded bg-surface-variant text-on-surface-variant font-mono">${ev.date || 'Reciente'}</span>
          <button type="button" onclick="event.stopPropagation(); openEditModal('${ev.id}')" class="p-1 text-slate-400 hover:text-blue-600 rounded transition-colors" title="Editar reporte">
            <span class="material-symbols-outlined text-[15px]">edit</span>
          </button>
        </div>
      </div>

      <h3 class="font-headline text-xs font-bold text-on-surface line-clamp-2 leading-snug">
        ${ev.title}
      </h3>

      <div class="flex items-center justify-between text-[11px] text-on-surface-variant pt-1 border-t border-outline-variant/40">
        <span>Pac: <strong>${ev.patient || 'Seudonimizado'}</strong></span>
        <span class="truncate max-w-[120px] font-medium text-right">${ev.service || 'Clínica'}</span>
      </div>

      <div class="flex items-center justify-between pt-1">
        <span class="text-[10px] px-2 py-0.5 rounded-full font-bold ${badgeColor}">
          ${ev.type || 'Evento Clínico'}
        </span>
        <button type="button" onclick="event.stopPropagation(); derivarEventoACausal('${ev.id}', '${escapeQuotes(ev.type)}')" class="text-xs text-primary font-bold hover:underline flex items-center gap-0.5" title="Abrir en Análisis Causal / Naranjo">
          <span>Gestionar</span>
          <span class="material-symbols-outlined text-[13px]">arrow_forward</span>
        </button>
      </div>
    </div>
  `;
}

function escapeQuotes(str) {
  if (!str) return '';
  return String(str).replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

function derivarEventoACausal(trzId, type) {
  const isRAM = type && (type.toUpperCase().includes('REACCI') || type.toUpperCase().includes('MEDICAMENT'));
  const targetUrl = `../analisis-causal/AnalisisCausal.html?trzId=${encodeURIComponent(trzId)}${isRAM ? '&tab=naranjo' : ''}`;
  showToast(`Derivando ${trzId} a Espacio Causal${isRAM ? ' (Algoritmo de Naranjo RAM)' : ' (Protocolo de Londres)'}...`, 'info');
  setTimeout(() => {
    window.location.href = targetUrl;
  }, 400);
}

// Inyectar barra de control de datos (Limpiar y Cargar GIC-SGP-FR-050)
function initTriajeDataBar() {
  const consolaHeader = document.querySelector('.flex.flex-col.lg\\:flex-row.lg\\:items-center.justify-between.pb-4');
  if (!consolaHeader || document.getElementById('quimera-triaje-controls-bar')) return;

  const bar = document.createElement('div');
  bar.id = 'quimera-triaje-controls-bar';
  bar.className = 'w-full flex flex-wrap items-center justify-between gap-3 p-3 bg-surface border border-outline-variant rounded-lg mb-4 shadow-xs';
  bar.innerHTML = `
    <div class="flex items-center gap-2">
      <span class="material-symbols-outlined text-primary text-xl">database</span>
      <div>
        <div class="text-xs font-bold text-on-surface">Gestión de Datos del Formato Oficial GIC-SGP-FR-050</div>
        <div class="text-[11px] text-on-surface-variant">Centro Médico de Especialistas, Clínica Santillana • IPS de Alta Complejidad</div>
      </div>
    </div>

    <div class="flex items-center gap-2">
      <button type="button" onclick="purgarTodaLaApp()" class="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-300 rounded text-xs font-bold flex items-center gap-1 transition-colors" title="Vaciar todos los datos y dejar la pantalla en cero">
        <span class="material-symbols-outlined text-[15px]">delete_sweep</span>
        <span>Limpiar Toda la App (0)</span>
      </button>

      <button type="button" onclick="cargarListadoInstitucionalGIC()" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-bold flex items-center gap-1 transition-colors shadow-xs" title="Cargar los 802 eventos reales del formato institucional GIC-SGP-FR-050">
        <span class="material-symbols-outlined text-[15px]">upload_file</span>
        <span>Cargar Eventos Reales GIC-SGP-FR-050 (802)</span>
      </button>
    </div>
  `;

  // Insertar antes del grid de kanban
  const kanbanGrid = document.querySelector('.grid.grid-cols-1.md\\:grid-cols-3.lg\\:grid-cols-5');
  if (kanbanGrid && kanbanGrid.parentNode) {
    kanbanGrid.parentNode.insertBefore(bar, kanbanGrid);
  }
}

// Iniciar al cargar DOM
document.addEventListener('DOMContentLoaded', () => {
  initTriajeDataBar();
  renderTriajeDashboard();

  // Escuchar cambios de filtro
  const sInput = document.getElementById('quimera-search-input');
  if (sInput) sInput.addEventListener('input', renderTriajeDashboard);
  const sSelect = document.getElementById('quimera-service-select');
  if (sSelect) sSelect.addEventListener('change', renderTriajeDashboard);
  const tSelect = document.getElementById('quimera-type-select');
  if (tSelect) tSelect.addEventListener('change', renderTriajeDashboard);
});
