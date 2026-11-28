/**
 * Mis Eventos RX by Quimera - Shared State & Navigation Helper
 */

const QUIMERA_DEFAULT_EVENTS = [];

function getStoredEvents() {
  const data = localStorage.getItem('quimera_clinical_events');
  if (data !== null) {
    try {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch(e) {}
  }
  // Si no hay datos en localStorage o es arreglo vacío pero existe el maestro institucional, inicializarlo
  if (window.EVENTOS_INSTITUCIONALES_GIC_SGP && window.EVENTOS_INSTITUCIONALES_GIC_SGP.length > 0) {
    localStorage.setItem('quimera_clinical_events', JSON.stringify(window.EVENTOS_INSTITUCIONALES_GIC_SGP));
    return window.EVENTOS_INSTITUCIONALES_GIC_SGP;
  }
  return [];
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
  // Ya unificado y gestionado de forma responsiva y elegante en nav_enhancer.js
}

document.addEventListener('DOMContentLoaded', () => {
  injectGlobalHeaderControls();
});
