export default (() => {

  const menos = document.querySelector(".boton-menos");
  const mas = document.querySelector(".boton-mas");
  const input= document.querySelector(".pantalla input");

  mas.addEventListener("click", (event) => {
    input.value++
  });
  menos.addEventListener("click", (event) => {
    if (input.value >0 ){
        input.value--
    }
  });
})();