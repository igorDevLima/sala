/** Escapa caracteres especiais para inserção segura em templates HTML */
export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Exibe aviso flutuante discreto (substitui alert) */
export function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const styles = {
    info: 'bg-surface-2 border-accent text-ink',
    success: 'bg-emerald-900/95 border-emerald-400 text-emerald-100',
    warn: 'bg-amber-900/95 border-amber-400 text-amber-100',
  };

  toast.className = `pointer-events-auto px-5 py-3.5 rounded-2xl border-2 font-bold text-sm shadow-2xl fade-in ${styles[type] || styles.info}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}
