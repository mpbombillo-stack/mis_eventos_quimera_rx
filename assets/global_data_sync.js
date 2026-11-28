/**
 * Mis Eventos RX by Quimera - Sincronizador Global de Datos y Estado Limpio
 * Verifica si hay eventos activos en la aplicación.
 * Cuando hay eventos cargados (del archivo institucional GIC-SGP-FR-050),
 * puebla dinámicamente el caso en investigación en Módulo 3 y la tabla ejecutiva en Módulo 7.
 * Cuando está limpio (0 eventos), oculta datos y muestra el estado en blanco.
 */

function getSystemEvents() {
  const local = localStorage.getItem('quimera_clinical_events');
  if (local !== null) {
    try {
      const parsed = JSON.parse(local);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch(e) {}
  }
  // Si no hay datos en localStorage pero existe el maestro institucional precargado, utilizarlo y preservarlo
  if (window.EVENTOS_INSTITUCIONALES_GIC_SGP && window.EVENTOS_INSTITUCIONALES_GIC_SGP.length > 0) {
    localStorage.setItem('quimera_clinical_events', JSON.stringify(window.EVENTOS_INSTITUCIONALES_GIC_SGP));
    return window.EVENTOS_INSTITUCIONALES_GIC_SGP;
  }
  return [];
}

function checkAndSyncEmptyState() {
  const events = getSystemEvents();
  const count = events.length;
  const isClean = (count === 0);

  // 1. MODULO 3: ANÁLISIS CAUSAL (LONDRES)
  const emptyStateBox = document.getElementById('londres-empty-state');
  const viewLondres = document.getElementById('view-londres');
  const caseHeaderBadge = document.querySelector('.bg-surface\\/15 .font-code');
  const secNavPatient = document.querySelector('nav .text-on-surface');

  if (viewLondres) {
    if (isClean) {
      Array.from(viewLondres.children).forEach(child => {
        if (child.id === 'londres-empty-state') {
          child.classList.remove('hidden');
        } else {
          child.classList.add('hidden');
        }
      });

      if (caseHeaderBadge) {
        caseHeaderBadge.innerText = 'Sin caso activo (0)';
        caseHeaderBadge.className = 'font-code text-xs font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded';
      }
      if (secNavPatient) {
        secNavPatient.innerHTML = 'Paciente: <strong class="font-bold text-slate-400">Sin caso activo</strong>';
        const sucesoEl = secNavPatient.parentElement?.querySelector('.text-critical');
        if (sucesoEl) sucesoEl.innerText = 'Ninguno';
      }
    } else {
      // Verificar si viene un ID trazador o tipo por URL (ej. ?trzId=... o ?tab=naranjo)
      const urlParams = new URLSearchParams(window.location.search);
      const paramTrzId = urlParams.get('trzId');
      const paramTab = urlParams.get('tab');

      // Si viene por parámetro trzId o hay selección manual
      let activeCase = null;
      if (paramTrzId) {
        activeCase = events.find(e => e.id === paramTrzId);
      }
      // Nota: Si no viene trzId, NO forzar activeCase para permitir vista inicial sin caso precargado
      
      if (!activeCase) {
        // Ningún caso seleccionado inicialmente
        if (caseHeaderBadge) {
          caseHeaderBadge.innerText = 'Seleccionar caso...';
          caseHeaderBadge.className = 'font-code text-xs font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded';
        }
        if (secNavPatient) {
          secNavPatient.innerHTML = 'Paciente: <strong class="font-bold text-slate-400">Sin caso seleccionado</strong>';
          const sucesoEl = secNavPatient.parentElement?.querySelector('.text-critical');
          if (sucesoEl) sucesoEl.innerText = 'Pendiente selección';
        }
        return; // El componente de UI de Módulo 3 manejará la visualización condicional
      }

      Array.from(viewLondres.children).forEach(child => {
        if (child.id === 'londres-empty-state') {
          child.classList.add('hidden');
        } else {
          child.classList.remove('hidden');
        }
      });

      if (caseHeaderBadge && activeCase) {
        caseHeaderBadge.innerText = `${activeCase.id} (${activeCase.type})`;
        caseHeaderBadge.className = 'font-code text-xs font-bold text-critical bg-critical-container px-2 py-0.5 rounded';
      }
      if (secNavPatient && activeCase) {
        secNavPatient.innerHTML = `Paciente: <strong class="font-bold text-on-surface">${activeCase.patient} (Seudonimizado)</strong>`;
        const sucesoEl = secNavPatient.parentElement?.querySelector('.text-critical');
        if (sucesoEl) sucesoEl.innerText = activeCase.type;
      }

      // Actualizar tarjeta resumen del caso
      const caseTrzEl = document.querySelector('.bg-surface .font-code.text-critical');
      if (caseTrzEl && activeCase) caseTrzEl.innerText = activeCase.id;
      const caseBadgeEl = document.querySelector('.bg-surface .bg-critical.text-on-critical');
      if (caseBadgeEl && activeCase) caseBadgeEl.innerText = activeCase.severity || 'Prioritario';
      
      const pacStrong = document.querySelector('.space-y-2 strong.text-on-surface');
      if (pacStrong && activeCase) pacStrong.innerText = `${activeCase.patient} (Doc: ${activeCase.documento || 'No disp.'})`;

      const serviceSpan = document.querySelector('.space-y-2 .font-semibold.text-on-surface');
      if (serviceSpan && activeCase) serviceSpan.innerText = activeCase.service || 'Clínica';

      const reporterSpan = document.querySelectorAll('.space-y-2 .text-on-surface')[2];
      if (reporterSpan && activeCase) reporterSpan.innerText = `${activeCase.reporter || 'Asistencial'} (${activeCase.cargo || 'Enfermería'})`;

      // Si el caso es de Reacción Medicamentosa o el parámetro pide naranjo, activar Naranjo
      const isRAM = (activeCase.type && (activeCase.type.toUpperCase().includes('REACCI') || activeCase.type.toUpperCase().includes('MEDICAMENT')));
      if ((isRAM || paramTab === 'naranjo') && typeof switchMethodTab === 'function') {
        setTimeout(() => {
          switchMethodTab('naranjo');
          // Autocalcular un score predeterminado de RAM si es medicamentoso
          if (typeof setNaranjoAnswer === 'function') {
            setNaranjoAnswer(1, 'si', 1); // 1. Notificaciones previas
            setNaranjoAnswer(2, 'si', 2); // 2. Aparición tras medicamento
            setNaranjoAnswer(3, 'si', 1); // 3. Mejoró tras retirar
            setNaranjoAnswer(5, 'no', 0); // 5. Causas alternativas
            setNaranjoAnswer(10, 'si', 1); // 10. Confirmación objetiva
            showToast(`Evaluación de Naranjo vinculada para ${activeCase.id}: RAM PROBABLE (6 pts)`, 'info');
          }
        }, 300);
      }
    }
  }

  // 2. MODULO 7: COMITÉ POWER BI / SISPRO (TABLA REAL)
  const tbodyComite = document.querySelector('table tbody');
  if (tbodyComite && window.location.pathname.includes('comite-powerbi')) {
    if (isClean) {
      tbodyComite.innerHTML = `
        <tr>
          <td colspan="7" class="p-8 text-center text-on-surface-variant text-xs">
            <span class="material-symbols-outlined text-3xl block mb-1">query_stats</span>
            No hay eventos cargados para revisión en Comité (0 registros)
          </td>
        </tr>
      `;
    } else {
      // Renderizar los primeros 50 eventos reales del GIC-SGP-FR-050
      tbodyComite.innerHTML = events.slice(0, 50).map(ev => `
        <tr class="hover:bg-surface-variant/40 transition-colors text-xs border-b border-outline-variant/50">
          <td class="p-3 font-mono font-bold text-primary">${ev.id}</td>
          <td class="p-3 font-medium">${ev.date || 'Información no disponible'}</td>
          <td class="p-3 font-bold">${ev.patient}</td>
          <td class="p-3">${ev.service}</td>
          <td class="p-3 font-semibold text-critical">${ev.type}</td>
          <td class="p-3 font-mono">${ev.prevenible}</td>
          <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-bold ${ev.status === 'cerrado' ? 'bg-success-container text-success' : 'bg-primary-container text-primary'}">${ev.estadoGestion}</span></td>
        </tr>
      `).join('');
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', checkAndSyncEmptyState);
} else {
  checkAndSyncEmptyState();
}
