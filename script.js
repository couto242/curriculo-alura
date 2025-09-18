document.addEventListener('DOMContentLoaded', () => {
  const itens = document.querySelectorAll('.cursos__feitos li[data-cert]');

function esconderTodos() {
    document.querySelectorAll('.certificado').forEach(img => {
      img.classList.remove('visible');
    });
  }

    itens.forEach(item => {
    item.addEventListener('click', () => {
      const id = item.dataset.cert;       
      esconderTodos();
      const img = document.getElementById(id);
      if (img) img.classList.add('visible');
    });

    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault(); 
        item.click();       
      }
    });
  });
});