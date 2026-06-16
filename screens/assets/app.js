/**
 * ClimaSense — Interações de formulário
 * ======================================
 * Script compartilhado entre as telas que possuem
 * elementos interativos além da navegação por links.
 *
 * A navegação entre telas é feita por <a href> nativos —
 * este arquivo cuida apenas das interações dentro de cada tela.
 */

/**
 * Alterna a seleção de tipo de ocorrência no formulário de report.
 * Garante exclusividade: apenas um botão permanece selecionado.
 *
 * @param {HTMLElement} btn - Botão de tipo clicado pelo usuário
 */
function selectType(btn) {
  document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

/**
 * Simula o envio do formulário de reporte.
 * Exibe uma mensagem de confirmação por 2,5 segundos
 * e depois retorna à tela anterior via History API.
 */
function submitReport() {
  const toast = document.getElementById('confirm-toast');
  toast.style.display = 'block';

  setTimeout(() => {
    window.history.back();
  }, 2500);
}
