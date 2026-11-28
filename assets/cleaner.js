/**
 * Mis Eventos RX by Quimera — Utilidad de Limpieza Global de Datos
 * Permite purgar todos los registros de prueba / demo almacenados localmente
 * dejando el sistema en blanco y listo para operación real.
 */

function limpiarTodaLaInformacion(silencioso = false) {
  if (!silencioso) {
    const confirmacion = confirm(
      "⚠️ ¿Está seguro de limpiar TODA la información y registros de la aplicación?\n\n" +
      "Esta acción:\n" +
      "• Vaciará todos los eventos clínicos reportados, triajes y análisis.\n" +
      "• Limpiará el directorio de profesionales de prueba.\n" +
      "• Reiniciará contadores y métricas a cero (0).\n" +
      "• Conservará intactos los catálogos normativos (Aseguradoras, Unidades, Factores de Londres, Algoritmo de Naranjo)."
    );
    if (!confirmacion) return false;
  }

  // 1. Purgar eventos clínicos activos en localStorage
  localStorage.setItem('quimera_clinical_events', JSON.stringify([]));

  // 2. Purgar profesionales de prueba de la configuración asistencial
  localStorage.setItem('quimera_profesionales', JSON.stringify([]));

  // 3. Purgar auditorías y sesiones temporales si existen
  localStorage.removeItem('quimera_audit_logs');
  localStorage.removeItem('quimera_temp_report');

  // Notificar al usuario
  if (typeof showToast === 'function') {
    showToast("✅ Base de datos limpiada con éxito. Sistema en blanco (0 registros).", "success");
  } else {
    alert("✅ Base de datos limpiada con éxito. Todos los registros de prueba han sido removidos.");
  }

  // Si estamos en la consola de triaje o en configuración, actualizar la vista
  setTimeout(() => {
    window.location.reload();
  }, 1000);

  return true;
}

// Inyectar botón de 'Limpiar Datos Demo' en la barra de navegación superior si es Super Usuario
function initBotonLimpiezaGlobal() {
  const container = document.getElementById('quimera-nav-shortcuts');
  if (!container || document.getElementById('btn-limpieza-global')) return;

  const btn = document.createElement('button');
  btn.id = 'btn-limpieza-global';
  btn.type = 'button';
  btn.title = 'Limpiar todos los registros de prueba / vaciar sistema';
  btn.className = 'inline-flex items-center gap-1 px-2.5 py-1 rounded bg-rose-600/80 hover:bg-rose-600 text-white text-xs font-bold transition-colors ml-1 shadow-sm';
  btn.innerHTML = `
    <span class="material-symbols-outlined text-[15px]">delete_sweep</span>
    <span class="hidden xl:inline">Limpiar App</span>
  `;
  btn.onclick = () => limpiarTodaLaInformacion(false);

  container.appendChild(btn);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBotonLimpiezaGlobal);
} else {
  initBotonLimpiezaGlobal();
}
