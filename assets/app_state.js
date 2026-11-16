/**
 * Mis Eventos RX by Quimera - Shared State & Navigation Helper
 */

const QUIMERA_DEFAULT_EVENTS = [
  {
    id: "TRZ-2026-00091",
    timeAgo: "Hace 25m",
    title: "Demora en respuesta de Código Azul (> 7 min)",
    patient: "M.A.G.",
    service: "Urgencias Trauma",
    status: "reportado", // reportado, triaje, causal, phva, cerrado
    type: "Indicio Inseguro",
    severity: "Moderado",
    date: "2026-11-16 17:45"
  },
  {
    id: "TRZ-2026-00090",
    timeAgo: "Hace 1h",
    title: "Extravasación CVC con Vasopresor (Noradrenalina)",
    patient: "R.D.C.",
    service: "UCI Adultos",
    status: "reportado",
    type: "Evento Adverso",
    severity: "Moderado",
    date: "2026-11-16 17:10"
  },
  {
    id: "TRZ-2026-00088",
    timeAgo: "Hace 3h",
    title: "Error de dispensación LASA (Cefazolina vs Cefotaxima)",
    patient: "D.F.R.",
    service: "Farmacia Satélite",
    status: "triaje",
    type: "Near Miss",
    severity: "Leve",
    gestor: "Dr. H.M.",
    date: "2026-11-16 15:20"
  },
  {
    id: "TRZ-2026-00084",
    timeAgo: "Hace 18h",
    title: "Reacción hemolítica transfusional por incompatibilidad ABO",
    patient: "E.S.M.",
    service: "Quirófano 4",
    status: "causal",
    type: "Centinela",
    severity: "Severo",
    countdown: "18:42:10",
    date: "2026-11-15 23:30"
  },
  {
    id: "TRZ-2026-00079",
    timeAgo: "Hace 2d",
    title: "Implementación de doble chequeo electrónico en NPT",
    patient: "L.F.M.",
    service: "Hospitalización Piso 4",
    status: "phva",
    type: "Evento Adverso",
    severity: "Moderado",
    phase: "HACER",
    assigned: "Lic. F.V. (Nutrición)",
    progress: 75,
    dueDate: "20-Nov-2026",
    date: "2026-11-14 10:00"
  },
  {
    id: "TRZ-2026-00068",
    timeAgo: "Hace 5d",
    title: "Falla en etiquetado de biopsia quirúrgica",
    patient: "P.T.J.",
    service: "Cirugía General",
    status: "cerrado",
    type: "Incidente",
    severity: "Leve",
    date: "2026-11-11 14:00"
  }
];

function getStoredEvents() {
  const data = localStorage.getItem('quimera_clinical_events');
  if (!data) {
    localStorage.setItem('quimera_clinical_events', JSON.stringify(QUIMERA_DEFAULT_EVENTS));
    return QUIMERA_DEFAULT_EVENTS;
  }
  return JSON.parse(data);
}

function saveStoredEvents(events) {
  localStorage.setItem('quimera_clinical_events', JSON.stringify(events));
}

function showToast(message, type = 'success') {
  let toast = document.getElementById('quimera-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'quimera-toast';
    toast.className = 'fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-2xl text-xs font-semibold transition-all duration-300 transform translate-y-10 opacity-0';
    document.body.appendChild(toast);
  }
  
  if (type === 'success') {
    toast.className = 'fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-2xl text-xs font-semibold transition-all duration-300 transform bg-emerald-600 text-white';
    toast.innerHTML = `<span class="material-symbols-outlined text-[18px]">check_circle</span><span>${message}</span>`;
  } else if (type === 'error') {
    toast.className = 'fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-2xl text-xs font-semibold transition-all duration-300 transform bg-rose-600 text-white';
    toast.innerHTML = `<span class="material-symbols-outlined text-[18px]">error</span><span>${message}</span>`;
  } else {
    toast.className = 'fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-2xl text-xs font-semibold transition-all duration-300 transform bg-blue-600 text-white';
    toast.innerHTML = `<span class="material-symbols-outlined text-[18px]">info</span><span>${message}</span>`;
  }

  requestAnimationFrame(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  });

  setTimeout(() => {
    toast.style.transform = 'translateY(10px)';
    toast.style.opacity = '0';
  }, 3500);
}

function injectGlobalHeaderControls() {
  const header = document.querySelector('header');
  if (!header) return;

  // Verificar si ya existe botón Inicio
  if (document.getElementById('quimera-home-btn')) return;

  // Crear contenedor de botones de navegacion rápida
  const homeBtn = document.createElement('a');
  homeBtn.id = 'quimera-home-btn';
  homeBtn.href = '/index.html';
  homeBtn.className = 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-all shadow-sm';
  homeBtn.innerHTML = '<span class="material-symbols-outlined text-[16px]">home</span><span>Inicio</span>';

  const catalogBtn = document.createElement('a');
  catalogBtn.id = 'quimera-catalog-btn';
  catalogBtn.href = '/modulos.html';
  catalogBtn.className = 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-cyan-600/30 hover:bg-cyan-600/50 text-cyan-200 text-xs font-semibold border border-cyan-400/30 transition-all';
  catalogBtn.innerHTML = '<span class="material-symbols-outlined text-[16px]">apps</span><span>Módulos</span>';

  // Buscar bloque izquierdo del header
  const leftBlock = header.querySelector('.flex.items-center.gap-4') || header.firstElementChild;
  if (leftBlock) {
    const navGroup = document.createElement('div');
    navGroup.className = 'flex items-center gap-2 ml-2';
    navGroup.appendChild(homeBtn);
    navGroup.appendChild(catalogBtn);
    leftBlock.appendChild(navGroup);
  }

  // Actualizar avatar/nombre de usuario con sesion real
  const session = JSON.parse(localStorage.getItem('quimera_session') || '{}');
  if (session && session.name) {
    const profileContainer = header.querySelector('.pl-2.border-l') || header.querySelector('[id*="user"]');
    if (profileContainer) {
      const avatarEl = profileContainer.querySelector('.rounded-full');
      const nameEl = profileContainer.querySelector('.font-semibold, .font-bold');
      const roleEl = profileContainer.querySelector('.text-\\[10px\\]');
      
      if (avatarEl) {
        const initials = session.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        avatarEl.innerText = initials || 'QF';
      }
      if (nameEl) {
        nameEl.innerText = session.name;
      }
      if (roleEl) {
        roleEl.innerText = session.roleName || 'Super Usuario';
      }
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  injectGlobalHeaderControls();
});
