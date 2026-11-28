/**
 * Mis Eventos RX by Quimera - Sincronizador Global de Datos y Estado Limpio
 * Verifica si hay eventos activos en la aplicación. Si la base de datos está limpia (0 eventos),
 * oculta completamente todos los datos fijos de demostración (incluyendo el caso centinela de Londres).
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

  // 1. MODULO 3: ANÁLISIS CAUSAL (LONDRES)
  const emptyStateBox = document.getElementById('londres-empty-state');
  const viewLondres = document.getElementById('view-londres');
  const caseHeaderBadge = document.querySelector('.bg-surface\\/15 .font-code.text-critical');
  const secNavPatient = document.querySelector('nav .text-on-surface');

  if (viewLondres && isClean) {
    // Ocultar todos los hijos de view-londres excepto el contenedor de estado vacío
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
  } else if (viewLondres && !isClean) {
    // Si hay eventos cargados, mostrar los hijos de view-londres y ocultar el estado vacío
    Array.from(viewLondres.children).forEach(child => {
      if (child.id === 'londres-empty-state') {
        child.classList.add('hidden');
      } else {
        child.classList.remove('hidden');
      }
    });
  }

  // 2. MODULO 4: PHVA
  const kanbanPhvaCards = document.querySelectorAll('.grid.grid-cols-1.md\\:grid-cols-2.xl\\:grid-cols-4 > div .space-y-3');
  if (kanbanPhvaCards.length && isClean) {
    kanbanPhvaCards.forEach(c => {
      c.innerHTML = `
        <div class="h-32 flex flex-col items-center justify-center text-center p-3 border border-dashed border-outline-variant/60 rounded-md text-on-surface-variant/60">
          <span class="material-symbols-outlined text-xl mb-1">checklist</span>
          <span class="text-xs">Sin planes en esta fase (0)</span>
        </div>
      `;
    });
  }

  // 3. MODULO 5: RADAR NLP Y BROTES IAAS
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

  // 4. MODULO 7: COMITÉ POWER BI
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

  // 5. MODULO 8: CIBERSEGURIDAD AUDITLOG
  const auditContainer = document.querySelector('.font-mono.text-xs.space-y-2');
  if (auditContainer && window.location.pathname.includes('ciberseguridad-audit') && isClean) {
    auditContainer.innerHTML = `
      <div class="text-slate-400 py-4 text-center">
        [AuditLog inicializado] No existen modificaciones ni transacciones registradas.
      </div>
    `;
  }
}

// Ejecutar inmediatamente
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', checkAndSyncEmptyState);
} else {
  checkAndSyncEmptyState();
}
