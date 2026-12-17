/*
=====================================================
 BURGUER HOUSE - DELIVERY
 Arquivo: script.js
 Finalidade: controlar produtos, filtros e carrinho.
=====================================================
*/


// =====================================================
// 1. VARIÁVEIS PRINCIPAIS
// =====================================================

let carrinho = [];


// =====================================================
// 2. FORMATAÇÃO DE PREÇOS
// =====================================================

const formatarPreco = valor => {
    return valor.toFixed(2).replace(".", ",");
};


// =====================================================
// 3. CARREGAMENTO E EXIBIÇÃO DOS PRODUTOS
// =====================================================

function carregarProdutos(categoria = "Todos") {

    const lista = document.getElementById("listaProdutos");

    // Filtra os produtos conforme a categoria selecionada.
    const filtrados = categoria === "Todos"
        ? produtos
        : produtos.filter(produto => produto.categoria === categoria);


    // Exibe os produtos na página.
    lista.innerHTML = filtrados.map(produto => `

        <article class="produto">

            <img
                src="${produto.imagem}"
                alt="${produto.nome}"
                loading="lazy"
                onerror="this.src='https://placehold.co/600x400?text=Foto+do+lanche'"
            >

            <div class="produto-info">

                <h3>${produto.nome}</h3>

                <p>${produto.descricao}</p>

                <div class="produto-rodape">

                    <span class="preco">
                        R$ ${formatarPreco(produto.preco)}
                    </span>

                    <button
                        class="adicionar"
                        onclick="adicionarCarrinho(${produto.id})"
                    >
                        Adicionar +
                    </button>

                </div>

            </div>

        </article>

    `).join("");

}


// =====================================================
// 4. ADICIONAR PRODUTOS AO CARRINHO
// =====================================================

function adicionarCarrinho(id) {

    // Localiza o produto pelo ID.
    const produto = produtos.find(item => item.id === id);

    if (!produto) return;

    // Adiciona o produto ao carrinho.
    carrinho.push(produto);

    atualizarCarrinho();

}


// =====================================================
// 5. REMOVER PRODUTOS DO CARRINHO
// =====================================================

function removerProduto(index) {

    // Remove o produto selecionado.
    carrinho.splice(index, 1);

    atualizarCarrinho();

}


// =====================================================
// 6. ATUALIZAR INFORMAÇÕES DO CARRINHO
// =====================================================

function atualizarCarrinho() {

    const itens = document.getElementById("itensCarrinho");

    // Calcula o valor total dos produtos.
    const total = carrinho.reduce(
        (soma, item) => soma + item.preco,
        0
    );


    // Atualiza a quantidade de produtos.
    document.getElementById("quantidade").textContent =
        carrinho.length;


    // Atualiza o resumo da quantidade.
    document.getElementById("resumoQuantidade").textContent =
        `${carrinho.length} ${carrinho.length === 1 ? "item" : "itens"}`;


    // Atualiza o valor total.
    document.getElementById("total").textContent =
        formatarPreco(total);


    // Verifica se o carrinho está vazio.
    if (carrinho.length === 0) {

        itens.textContent = "Seu carrinho está vazio.";

        return;
    }


    // Exibe os produtos adicionados.
    itens.innerHTML = carrinho.map((produto, index) => `

        <div class="item-carrinho">

            <span>
                ${produto.nome} — R$ ${formatarPreco(produto.preco)}
            </span>

            <button
                class="remover"
                onclick="removerProduto(${index})"
            >
                Remover
            </button>

        </div>

    `).join("");

}


// =====================================================
// 7. MOSTRAR CARRINHO
// =====================================================

function mostrarCarrinho() {

    document
        .getElementById("carrinho")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// =====================================================
// 8. FINALIZAR PEDIDO
// =====================================================

function finalizarPedido() {

    // Impede a finalização de um carrinho vazio.
    if (carrinho.length === 0) {

        alert("Adicione pelo menos um produto ao carrinho.");

        return;
    }


    // Calcula o valor total.
    const total = carrinho.reduce(
        (soma, item) => soma + item.preco,
        0
    );


    // Cria o resumo dos produtos.
    const resumo = carrinho
        .map(item => `• ${item.nome}`)
        .join("\n");


    // Exibe a confirmação demonstrativa.
    alert(
        `Pedido demonstrativo!\n\n` +
        `${resumo}\n\n` +
        `Total: R$ ${formatarPreco(total)}\n\n` +
        `Nenhum pedido ou pagamento foi enviado.`
    );


    // Limpa o carrinho após a finalização.
    carrinho = [];

    atualizarCarrinho();

}


// =====================================================
// 9. FILTROS DO CARDÁPIO
// =====================================================

document
    .getElementById("filtros")
    .addEventListener("click", evento => {

        // Identifica o botão selecionado.
        const botao = evento.target.closest(
            "button[data-categoria]"
        );

        if (!botao) return;


        // Remove a seleção dos outros filtros.
        document
            .querySelectorAll(".filtro")
            .forEach(item => {
                item.classList.remove("ativo");
            });


        // Ativa o filtro selecionado.
        botao.classList.add("ativo");


        // Carrega os produtos da categoria.
        carregarProdutos(botao.dataset.categoria);

    });


// =====================================================
// 10. INICIALIZAÇÃO DO SITE
// =====================================================

// Carrega todos os produtos.
carregarProdutos();

// Inicializa o carrinho.
atualizarCarrinho();