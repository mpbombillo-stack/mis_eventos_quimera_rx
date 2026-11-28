/**
 * Barra de Navegación Rápida Unificada (Header & Dropdown de Módulos)
 * Garantiza que en cualquier pantalla de la aplicación el usuario pueda acceder
 * con un solo click a cualquiera de los 9 módulos clínicos y al catálogo general.
 * Incorpora la codificación oficial del formulario institucional: GIC-SGP-FR-050.
 */

window.MODULOS_SOGCS = [
  { id: 1, nombre: "1. Triaje & KPIs", icon: "dashboard", url: "/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/dashboard-triaje/DashboardTriaje.html" },
  { id: 2, nombre: "2. Wizard Reporte", icon: "assignment_add", url: "/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/wizard-reporte/WizardReporte.html" },
  { id: 3, nombre: "3. Análisis Causal", icon: "account_tree", url: "/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/analisis-causal/AnalisisCausal.html" },
  { id: 4, nombre: "4. Ciclo PHVA & Mejora", icon: "view_kanban", url: "/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/ciclo-phva/CicloPHVA.html" },
  { id: 5, nombre: "5. Radar NLP & IAAS", icon: "radar", url: "/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/radar-nlp/RadarNLP.html" },
  { id: 6, nombre: "6. Parametrización & RBAC", icon: "tune", url: "/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/parametrizacion-rbac/ParametrizacionRBAC.html" },
  { id: 7, nombre: "7. Comité SISPRO / Power BI", icon: "insights", url: "/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/comite-powerbi/ComitePowerBI.html" },
  { id: 8, nombre: "8. Ciberseguridad & AuditLog", icon: "shield_lock", url: "/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/ciberseguridad-audit/CiberseguridadAudit.html" },
  { id: 9, nombre: "9. Config. Asistencial", icon: "build_circle", url: "/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/configuracion-asistencial/ConfiguracionAsistencial.html" },
  { id: 10, nombre: "10. Normatividad Legal", icon: "gavel", url: "/stitch_plataforma_hospitalaria_de_seguridad_cl_nica/normatividad-legal/NormatividadLegal.html" }
];

function initUnifiedHeaderNav() {
  const header = document.querySelector('header');
  if (!header || document.getElementById('quimera-nav-shortcuts')) return;

  // Insertar en la primera división del header
  const titleBox = header.querySelector('.flex.items-center.gap-4, .flex.items-center.gap-2, .flex.items-center.space-x-3') || header.firstElementChild;
  if (titleBox) {
    const navShortcuts = document.createElement('div');
    navShortcuts.id = 'quimera-nav-shortcuts';
    navShortcuts.className = 'flex items-center gap-2 ml-3 pl-3 border-l border-white/20 flex-wrap';
    navShortcuts.innerHTML = `
      <!-- Badge Oficial del Formulario Institucional -->
      <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-400/40 text-[11px] font-mono font-bold shadow-xs" title="Formato Oficial de Análisis de Eventos a la Atención en Salud">
        <span class="material-symbols-outlined text-[14px] text-amber-400">description</span>
        <span>GIC-SGP-FR-050</span>
      </div>

      <a href="/index.html" class="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors" title="Portada / Inicio">
        <span class="material-symbols-outlined text-[16px]">home</span>
        <span class="hidden xl:inline">Inicio</span>
      </a>

      <a href="/modulos.html" class="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors" title="Catálogo de Pantallas y Módulos">
        <span class="material-symbols-outlined text-[16px]">apps</span>
        <span class="hidden md:inline">Módulos</span>
      </a>

      <!-- Desplegable Rápido de Salto a Módulos -->
      <div class="relative inline-block text-left" id="dropdown-modulos-container">
        <button type="button" onclick="toggleModulosDropdown(event)" id="btnModulosDropdown" class="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors" title="Cambiar a otro módulo">
          <span class="material-symbols-outlined text-[16px]">swap_horiz</span>
          <span class="hidden lg:inline">Ir a Módulo...</span>
          <span class="material-symbols-outlined text-[14px]">arrow_drop_down</span>
        </button>

        <div id="dropdown-modulos-menu" class="hidden absolute left-0 mt-1 w-64 rounded-lg bg-slate-900 border border-slate-700 shadow-2xl py-1.5 z-50 text-xs">
          <div class="px-3 py-1.5 font-bold uppercase tracking-wider text-[10px] text-cyan-400 border-b border-slate-800 flex items-center justify-between">
            <span>Navegación SOGCS</span>
            <span class="text-slate-400">10 Módulos</span>
          </div>
          <div class="max-h-80 overflow-y-auto py-1">
            ${window.MODULOS_SOGCS.map(m => `
              <a href="${m.url}" class="flex items-center gap-2.5 px-3 py-2 text-slate-200 hover:bg-cyan-950 hover:text-cyan-300 font-medium transition-colors">
                <span class="material-symbols-outlined text-[16px] text-cyan-400">${m.icon}</span>
                <span>${m.nombre}</span>
              </a>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    titleBox.appendChild(navShortcuts);
  }

  // Cerrar menú al hacer clic fuera
  document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('dropdown-modulos-menu');
    const btn = document.getElementById('btnModulosDropdown');
    if (dropdown && !dropdown.contains(e.target) && btn && !btn.contains(e.target)) {
      dropdown.classList.add('hidden');
    }
  });

  // Enriquecer la barra horizontal secundaria si existe (módulos 3 y 7)
  enrichSecondaryNav();
}

function enrichSecondaryNav() {
  const secNav = document.querySelector('nav.bg-surface');
  if (!secNav) return;

  const linksContainer = secNav.querySelector('.flex.items-center.gap-6');
  if (linksContainer) {
    if (!linksContainer.querySelector('.btn-ver-todos-modulos')) {
      const verTodos = document.createElement('a');
      verTodos.href = '/modulos.html';
      verTodos.className = 'btn-ver-todos-modulos hover:text-primary pb-1 flex items-center gap-1 text-slate-500 font-semibold';
      verTodos.innerHTML = '<span class="material-symbols-outlined text-[15px]">grid_view</span><span>Todos los Módulos (9)</span>';
      linksContainer.appendChild(verTodos);
    }
  }
}

function toggleModulosDropdown(e) {
  if (e) e.stopPropagation();
  const dropdown = document.getElementById('dropdown-modulos-menu');
  if (dropdown) {
    dropdown.classList.toggle('hidden');
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initUnifiedHeaderNav);
} else {
  initUnifiedHeaderNav();
}
