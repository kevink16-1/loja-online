function comprar(produto) {
  alert(
    "🖤 O item '" +
    produto +
    "' foi adicionado ao grimório de compras."
  );
}

/* partículas mágicas */

const body = document.body;

for (let i = 0; i < 40; i++) {
  const estrela = document.createElement("span");

  estrela.classList.add("estrela");

  estrela.style.left = Math.random() * window.innerWidth + "px";

  estrela.style.top = Math.random() * window.innerHeight + "px";

  estrela.style.animationDuration =
    Math.random() * 3 + 2 + "s";

  body.appendChild(estrela);
}

const style = document.createElement("style");

style.innerHTML = `
.estrela{
  position: fixed;
  width: 3px;
  height: 3px;
  background: #d6a7ff;
  border-radius: 50%;
  box-shadow: 0 0 10px #d6a7ff;
  animation: brilho infinite alternate;
  z-index: -1;
}

@keyframes brilho{
  from{
    opacity: 0.2;
    transform: scale(1);
  }

  to{
    opacity: 1;
    transform: scale(2);
  }
}
`;

document.head.appendChild(style);