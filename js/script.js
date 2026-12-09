let carrinho = [];

const formatarPreco = valor => valor.toFixed(2).replace(".", ",");

function carregarProdutos(categoria = "Todos") {
  const lista = document.getElementById("listaProdutos");
  const filtrados = categoria === "Todos"
    ? produtos
    : produtos.filter(produto => produto.categoria === categoria);

  lista.innerHTML = filtrados.map(produto => `
    <article class="produto">
      <img src="${produto.imagem}" alt="${produto.nome}" loading="lazy"
           onerror="this.src='https://placehold.co/600x400?text=Foto+do+lanche'">
      <div class="produto-info">
        <h3>${produto.nome}</h3>
        <p>${produto.descricao}</p>
        <div class="produto-rodape">
          <span class="preco">R$ ${formatarPreco(produto.preco)}</span>
          <button class="adicionar" onclick="adicionarCarrinho(${produto.id})">Adicionar +</button>
        </div>
      </div>
    </article>
  `).join("");
}

function adicionarCarrinho(id) {
  const produto = produtos.find(item => item.id === id);
  if (!produto) return;
  carrinho.push(produto);
  atualizarCarrinho();
}

function removerProduto(index) {
  carrinho.splice(index, 1);
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const itens = document.getElementById("itensCarrinho");
  const total = carrinho.reduce((soma, item) => soma + item.preco, 0);

  document.getElementById("quantidade").textContent = carrinho.length;
  document.getElementById("resumoQuantidade").textContent =
    `${carrinho.length} ${carrinho.length === 1 ? "item" : "itens"}`;
  document.getElementById("total").textContent = formatarPreco(total);

  if (carrinho.length === 0) {
    itens.textContent = "Seu carrinho está vazio.";
    return;
  }

  itens.innerHTML = carrinho.map((produto, index) => `
    <div class="item-carrinho">
      <span>${produto.nome} — R$ ${formatarPreco(produto.preco)}</span>
      <button class="remover" onclick="removerProduto(${index})">Remover</button>
    </div>
  `).join("");
}

function mostrarCarrinho() {
  document.getElementById("carrinho").scrollIntoView({ behavior: "smooth" });
}

function finalizarPedido() {
  if (carrinho.length === 0) {
    alert("Adicione pelo menos um produto ao carrinho.");
    return;
  }

  const total = carrinho.reduce((soma, item) => soma + item.preco, 0);
  const resumo = carrinho.map(item => `• ${item.nome}`).join("\n");
  alert(`Pedido demonstrativo!\n\n${resumo}\n\nTotal: R$ ${formatarPreco(total)}\n\nNenhum pedido ou pagamento foi enviado.`);
  carrinho = [];
  atualizarCarrinho();
}

document.getElementById("filtros").addEventListener("click", evento => {
  const botao = evento.target.closest("button[data-categoria]");
  if (!botao) return;
  document.querySelectorAll(".filtro").forEach(item => item.classList.remove("ativo"));
  botao.classList.add("ativo");
  carregarProdutos(botao.dataset.categoria);
});

carregarProdutos();
atualizarCarrinho();
