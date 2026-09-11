export default (() => {
  const enviar = document.querySelector('.enviar');

  enviar.addEventListener('click', (event) => {
    event.preventDefault();
    alert("mensaje de formulario enviado");
  });

})();
