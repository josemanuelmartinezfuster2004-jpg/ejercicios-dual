const cards = document.querySelector(".cards");
const anterior = document.querySelector(".anterior");
const siguiente = document.querySelector(".siguiente");

siguiente.addEventListener("click", () => {
    cards.scrollBy({
        left: cards.clientWidth,
        behavior: "smooth"
    });
});

anterior.addEventListener("click", () => {
    cards.scrollBy({
        left: -cards.clientWidth,
        behavior: "smooth"
    });
});
