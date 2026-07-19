const overlay = document.getElementById('overlay');
const modalContent = document.getElementById('modal-content');
const closeBtn = document.getElementById('modal-close');

const TEMPLATES = {
  info: `
    <h2>ℹ️ Informação</h2>
    <p>Este é um modal informativo simples, ideal para avisos e mensagens rápidas ao usuário.</p>
  `,
  confirm: `
    <h2>⚠️ Tem certeza?</h2>
    <p>Esta ação não pode ser desfeita. Deseja continuar mesmo assim?</p>
    <div class="modal-actions">
      <button class="btn-cancel" id="cancel-btn">Cancelar</button>
      <button class="btn-confirm" id="confirm-btn">Confirmar</button>
    </div>
  `,
  form: `
    <h2>📝 Fale conosco</h2>
    <form id="modal-form">
      <input type="text" id="modal-name" placeholder="Seu nome" required>
      <textarea rows="3" placeholder="Sua mensagem" required></textarea>
      <button type="submit">Enviar</button>
    </form>
  `,
};

function openModal(type) {
  modalContent.innerHTML = TEMPLATES[type];
  overlay.classList.remove('hidden');

  if (type === 'confirm') {
    document.getElementById('cancel-btn').addEventListener('click', closeModal);
    document.getElementById('confirm-btn').addEventListener('click', () => {
      alert('Ação confirmada!');
      closeModal();
    });
  }

  if (type === 'form') {
    document.getElementById('modal-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('modal-name').value;
      alert(`Obrigado, ${name}! Mensagem enviada.`);
      closeModal();
    });
  }
}

function closeModal() {
  overlay.classList.add('hidden');
}

document.querySelectorAll('[data-modal]').forEach(btn => {
  btn.addEventListener('click', () => openModal(btn.dataset.modal));
});

closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
