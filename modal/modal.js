export default (() => {
  const btnAbrirModal = document.querySelector('.boton-modal-abrir');
  const modal = document.querySelector('.modal');
  const btnCerrarModal = document.querySelector('.boton-modal-cerrar');
  const botonEnviarModal = document.querySelector('.boton-modal-enviar');

  btnAbrirModal.addEventListener('click', () => {
    modal.classList.add('modal-active');
    btnAbrirModal.classList.add('boton-modal-abrir-desactive');
  });

  botonEnviarModal.addEventListener('click', () => {
    btnAbrirModal.classList.remove('boton-modal-abrir-desactive');
    modal.classList.remove('modal-active');

  });

  btnCerrarModal.addEventListener('click', () => {
    btnAbrirModal.classList.remove('boton-modal-abrir-desactive');
    modal.classList.remove('modal-active');

  });
})();