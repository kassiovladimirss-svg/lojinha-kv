/* =====================================================
   BURGUER HOUSE - SISTEMA PRINCIPAL
===================================================== */

const $ = id => document.getElementById(id);

const CHAVE_CARRINHO = "burgerHouseCarrinho";
const CHAVE_USUARIO = "burgerHouseUsuario";
const CHAVE_USUARIOS = "burgerHouseUsuarios";

const formatar = valor => valor.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

function lerArmazenamento(chave, padrao) {
    try {
        return JSON.parse(localStorage.getItem(chave)) ?? padrao;
    } catch {
        return padrao;
    }
}

let carrinho = lerArmazenamento(CHAVE_CARRINHO, []);
if (!Array.isArray(carrinho)) carrinho = [];

let categoriaAtual = "Todos";
let modoCadastro = false;
let toastTimer;


/* =====================================================
   1. ARMAZENAMENTO E AVISOS
===================================================== */

function salvarCarrinho() {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
}

function aviso(mensagem) {
    const el = $("toast");

    if (!el) {
        alert(mensagem);
        return;
    }

    el.textContent = mensagem;
    el.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        el.classList.remove("show");
    }, 2600);
}


/* =====================================================
   2. PRODUTOS, BUSCA E FILTROS
===================================================== */

function renderizarProdutos() {
    const lista = $("listaProdutos");
    if (!lista) return;

    const busca = $("campoBusca")?.value.trim().toLowerCase() || "";

    const filtrados = produtosDaLoja.filter(produto => {
        const categoria = categoriaAtual === "Todos" ||
            produto.categoria === categoriaAtual;

        const pesquisa = `${produto.nome} ${produto.descricao}`
            .toLowerCase().includes(busca);

        return categoria && pesquisa;
    });

    if (!filtrados.length) {
        lista.innerHTML = "<p>Nenhum produto encontrado.</p>";
        return;
    }

    lista.innerHTML = filtrados.map(produto => `
        <article class="product-card">
            <img
                src="${produto.imagem}"
                alt="${produto.nome}"
                loading="lazy"
                onerror="this.src='https://placehold.co/800x500?text=Burguer+House'"
            >

            <div class="product-info">
                <span class="product-category">${produto.categoria}</span>
                <h3>${produto.nome}</h3>
                <p>${produto.descricao}</p>

                <div class="product-bottom">
                    <span class="price">R$ ${formatar(produto.preco)}</span>

                    <button class="add-btn"
                        onclick="adicionarCarrinho(${produto.id})">
                        + Adicionar
                    </button>
                </div>
            </div>
        </article>
    `).join("");
}


/* =====================================================
   3. CARRINHO
===================================================== */

function adicionarCarrinho(id) {
    const produto = produtosDaLoja.find(p => p.id === id);
    if (!produto) return;

    const item = carrinho.find(p => p.id === id);

    if (item) {
        item.quantidade++;
    } else {
        carrinho.push({ ...produto, quantidade: 1 });
    }

    atualizarCarrinho();
    aviso(`${produto.nome} adicionado ao carrinho.`);
}

function alterarQuantidade(id, delta) {
    const item = carrinho.find(p => p.id === id);
    if (!item) return;

    item.quantidade += delta;

    if (item.quantidade <= 0) {
        removerItem(id);
        return;
    }

    atualizarCarrinho();
}

function removerItem(id) {
    carrinho = carrinho.filter(p => p.id !== id);
    atualizarCarrinho();
}


/* =====================================================
   4. ATUALIZAÇÃO DO CARRINHO
===================================================== */

function atualizarCarrinho() {
    salvarCarrinho();

    const quantidade = carrinho.reduce(
        (soma, item) => soma + item.quantidade, 0
    );

    const subtotal = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade, 0
    );

    const entrega = carrinho.length ? 5 : 0;
    const total = subtotal + entrega;

    if ($("quantidade"))
        $("quantidade").textContent = quantidade;

    if ($("resumoQuantidade"))
        $("resumoQuantidade").textContent =
            `${quantidade} ${quantidade === 1 ? "item" : "itens"}`;

    if ($("subtotal"))
        $("subtotal").textContent = formatar(subtotal);

    if ($("total"))
        $("total").textContent = formatar(total);

    if ($("valorEntrega"))
        $("valorEntrega").textContent = `R$ ${formatar(entrega)}`;

    const lista = $("itensCarrinho");
    if (!lista) return;

    lista.innerHTML = carrinho.length
        ? carrinho.map(item => `
            <div class="cart-row">
                <img
                    src="${item.imagem}"
                    alt="${item.nome}"
                    onerror="this.src='https://placehold.co/200x200?text=Produto'"
                >

                <div>
                    <h4>${item.nome}</h4>
                    <small>R$ ${formatar(item.preco)} cada</small>

                    <div class="quantity">
                        <button onclick="alterarQuantidade(${item.id}, -1)"
                            aria-label="Diminuir">−</button>

                        <span>${item.quantidade}</span>

                        <button onclick="alterarQuantidade(${item.id}, 1)"
                            aria-label="Aumentar">+</button>
                    </div>
                </div>

                <div>
                    <strong>
                        R$ ${formatar(item.preco * item.quantidade)}
                    </strong>
                    <br>
                    <button class="remove"
                        onclick="removerItem(${item.id})">
                        Remover
                    </button>
                </div>
            </div>
        `).join("")
        : '<p class="empty">Seu carrinho está vazio. Escolha algo delicioso no cardápio!</p>';
}


/* =====================================================
   5. FINALIZAÇÃO DO PEDIDO
===================================================== */

function finalizarPedido() {
    if (!carrinho.length) {
        aviso("Adicione pelo menos um produto ao carrinho.");
        return;
    }

    const usuario = lerArmazenamento(CHAVE_USUARIO, null);

    if (!usuario) {
        abrirModal();
        aviso("Entre ou crie uma conta para continuar.");
        return;
    }

    const endereco = $("endereco")?.value.trim() || "";

    if (endereco.length < 8) {
        $("endereco")?.focus();
        aviso("Informe um endereço de entrega válido.");
        return;
    }

    const pagamento = $("pagamento")?.value || "Não informado";

    const total = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade, 0
    ) + 5;

    const resumo = carrinho.map(
        item => `${item.quantidade}x ${item.nome}`
    ).join(", ");

    alert(`
PEDIDO DEMONSTRATIVO

Cliente: ${usuario.nome}
Itens: ${resumo}
Endereço: ${endereco}
Pagamento: ${pagamento}
Total: R$ ${formatar(total)}

Nenhum pagamento foi realizado.
O pedido não foi enviado.
    `);

    carrinho = [];
    atualizarCarrinho();

    if ($("endereco")) $("endereco").value = "";

    aviso("Demonstração finalizada. Obrigado!");
}


/* =====================================================
   6. LOGIN E CADASTRO
===================================================== */

function abrirModal() {
    $("modalLogin")?.classList.add("open");
    $("modalLogin")?.setAttribute("aria-hidden", "false");
}

function fecharModal() {
    $("modalLogin")?.classList.remove("open");
    $("modalLogin")?.setAttribute("aria-hidden", "true");
}

function atualizarModoLogin() {
    if (!$("tituloLogin")) return;

    $("tituloLogin").textContent = modoCadastro
        ? "Criar cadastro"
        : "Entrar na conta";

    $("textoLogin").textContent = modoCadastro
        ? "Preencha os dados para criar seu acesso demonstrativo."
        : "Acesse para continuar seu pedido.";

    $("nomeLogin")?.classList.toggle("hidden", !modoCadastro);
    $("labelNome")?.classList.toggle("hidden", !modoCadastro);

    if ($("nomeLogin")) $("nomeLogin").required = modoCadastro;

    if ($("enviarLogin")) {
        $("enviarLogin").textContent = modoCadastro
            ? "Criar conta"
            : "Entrar";
    }

    if ($("textoAlternar")) {
        $("textoAlternar").textContent = modoCadastro
            ? "Já possui uma conta?"
            : "Ainda não tem conta?";
    }

    if ($("alternarLogin")) {
        $("alternarLogin").textContent = modoCadastro
            ? "Entrar"
            : "Criar cadastro";
    }
}

function atualizarBotaoLogin() {
    const usuario = lerArmazenamento(CHAVE_USUARIO, null);

    if ($("abrirLogin")) {
        $("abrirLogin").textContent = usuario ? "Sair" : "Entrar";
    }
}


/* =====================================================
   7. FORMULÁRIO DE LOGIN E CADASTRO
===================================================== */

$("formLogin")?.addEventListener("submit", evento => {
    evento.preventDefault();

    const email = $("emailLogin").value.trim().toLowerCase();
    const senha = $("senhaLogin").value;

    const usuarios = lerArmazenamento(CHAVE_USUARIOS, {});

    if (modoCadastro) {
        const nome = $("nomeLogin").value.trim();

        if (nome.length < 2) {
            aviso("Informe seu nome.");
            return;
        }

        if (usuarios[email]) {
            aviso("Este e-mail já possui cadastro.");
            return;
        }

        usuarios[email] = { nome, senha };

        localStorage.setItem(CHAVE_USUARIOS, JSON.stringify(usuarios));
        localStorage.setItem(CHAVE_USUARIO, JSON.stringify({ nome, email }));

    } else {
        if (!usuarios[email] || usuarios[email].senha !== senha) {
            aviso("E-mail ou senha incorretos.");
            return;
        }

        localStorage.setItem(CHAVE_USUARIO, JSON.stringify({
            nome: usuarios[email].nome,
            email
        }));
    }

    fecharModal();
    atualizarBotaoLogin();
    aviso("Acesso realizado com sucesso!");
    $("formLogin").reset();
});


/* =====================================================
   8. EVENTOS DE LOGIN E MODAL
===================================================== */

$("abrirLogin")?.addEventListener("click", () => {
    if (localStorage.getItem(CHAVE_USUARIO)) {
        localStorage.removeItem(CHAVE_USUARIO);
        atualizarBotaoLogin();
        aviso("Você saiu da conta.");
        return;
    }

    modoCadastro = false;
    atualizarModoLogin();
    abrirModal();
});

$("alternarLogin")?.addEventListener("click", () => {
    modoCadastro = !modoCadastro;
    atualizarModoLogin();
});

document.querySelectorAll("[data-close]").forEach(botao => {
    botao.addEventListener("click", fecharModal);
});

$("modalLogin")?.addEventListener("click", evento => {
    if (evento.target === $("modalLogin")) fecharModal();
});


/* =====================================================
   9. FILTROS E BUSCA
===================================================== */

$("filtros")?.addEventListener("click", evento => {
    const botao = evento.target.closest("[data-categoria]");
    if (!botao) return;

    categoriaAtual = botao.dataset.categoria;

    document.querySelectorAll(".filter").forEach(item => {
        item.classList.toggle("active", item === botao);
    });

    renderizarProdutos();
});

$("campoBusca")?.addEventListener("input", renderizarProdutos);


/* =====================================================
   10. NAVEGAÇÃO E FINALIZAÇÃO
===================================================== */

$("irCarrinho")?.addEventListener("click", () => {
    $("carrinho")?.scrollIntoView({ behavior: "smooth" });
});

$("finalizarPedido")?.addEventListener("click", finalizarPedido);


/* =====================================================
   11. NEWSLETTER
===================================================== */

$("formNewsletter")?.addEventListener("submit", evento => {
    evento.preventDefault();
    aviso("Cadastro demonstrativo realizado!");
    evento.target.reset();
});


/* =====================================================
   12. MENU RESPONSIVO
===================================================== */

$("menuToggle")?.addEventListener("click", () => {
    $("navLinks")?.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        $("navLinks")?.classList.remove("open");
    });
});


/* =====================================================
   13. CARROSSEL
===================================================== */

let slideAtual = 0;

const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".dot")];

function mostrarSlide(indice) {
    if (!slides.length) return;

    slideAtual = (indice + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === slideAtual);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === slideAtual);
    });
}

$("slidePrev")?.addEventListener("click", () => {
    mostrarSlide(slideAtual - 1);
});

$("slideNext")?.addEventListener("click", () => {
    mostrarSlide(slideAtual + 1);
});

dots.forEach((dot, indice) => {
    dot.addEventListener("click", () => mostrarSlide(indice));
});

if (slides.length > 1) {
    setInterval(() => mostrarSlide(slideAtual + 1), 6000);
}


/* =====================================================
   14. INICIALIZAÇÃO
===================================================== */

renderizarProdutos();
atualizarCarrinho();
atualizarBotaoLogin();
atualizarModoLogin();
mostrarSlide(0);