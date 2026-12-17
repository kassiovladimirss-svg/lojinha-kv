const $ = (id) => document.getElementById(id);
const formatar = (valor) => valor.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
const CHAVE_CARRINHO = "burgerHouseCarrinho";
let carrinho = JSON.parse(localStorage.getItem(CHAVE_CARRINHO) || "[]");
let categoriaAtual = "Todos";
let modoCadastro = false;
let toastTimer;

function salvarCarrinho(){localStorage.setItem(CHAVE_CARRINHO,JSON.stringify(carrinho));}
function aviso(mensagem){const el=$("toast");el.textContent=mensagem;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600);}

function renderizarProdutos(){
  const busca=$("campoBusca").value.trim().toLowerCase();
  const filtrados=produtosDaLoja.filter(p=>(categoriaAtual==="Todos"||p.categoria===categoriaAtual)&&(`${p.nome} ${p.descricao}`.toLowerCase().includes(busca)));
  $("listaProdutos").innerHTML=filtrados.length?filtrados.map(p=>`
    <article class="product-card">
      <img src="${p.imagem}" alt="${p.nome}" loading="lazy" onerror="this.src='https://placehold.co/800x500?text=Burguer+House'">
      <div class="product-info"><span class="product-category">${p.categoria}</span><h3>${p.nome}</h3><p>${p.descricao}</p>
      <div class="product-bottom"><span class="price">R$ ${formatar(p.preco)}</span><button class="add-btn" onclick="adicionarCarrinho(${p.id})">+ Adicionar</button></div></div>
    </article>`).join(""):'<p>Nenhum produto encontrado.</p>';
}
function adicionarCarrinho(id){
  const produto=produtosDaLoja.find(p=>p.id===id);if(!produto)return;
  const item=carrinho.find(i=>i.id===id);if(item)item.quantidade++;else carrinho.push({...produto,quantidade:1});
  atualizarCarrinho();aviso(`${produto.nome} adicionado ao carrinho.`);
}
function alterarQuantidade(id,delta){
  const item=carrinho.find(i=>i.id===id);if(!item)return;
  item.quantidade+=delta;if(item.quantidade<=0)carrinho=carrinho.filter(i=>i.id!==id);
  atualizarCarrinho();
}
function removerItem(id){carrinho=carrinho.filter(i=>i.id!==id);atualizarCarrinho();}
function atualizarCarrinho(){
  salvarCarrinho();const qtd=carrinho.reduce((s,i)=>s+i.quantidade,0);
  const subtotal=carrinho.reduce((s,i)=>s+i.preco*i.quantidade,0);
  const entrega=carrinho.length?5:0;const total=subtotal+entrega;
  $("quantidade").textContent=qtd;$("resumoQuantidade").textContent=`${qtd} ${qtd===1?"item":"itens"}`;
  $("subtotal").textContent=formatar(subtotal);$("total").textContent=formatar(total);$("valorEntrega").textContent=`R$ ${formatar(entrega)}`;
  $("itensCarrinho").innerHTML=carrinho.length?carrinho.map(i=>`
    <div class="cart-row"><img src="${i.imagem}" alt="${i.nome}">
      <div><h4>${i.nome}</h4><small>R$ ${formatar(i.preco)} cada</small>
      <div class="quantity"><button onclick="alterarQuantidade(${i.id},-1)" aria-label="Diminuir">−</button><span>${i.quantidade}</span><button onclick="alterarQuantidade(${i.id},1)" aria-label="Aumentar">+</button></div></div>
      <div><strong>R$ ${formatar(i.preco*i.quantidade)}</strong><br><button class="remove" onclick="removerItem(${i.id})">Remover</button></div></div>`).join(""):'<p class="empty">Seu carrinho está vazio. Escolha algo delicioso no cardápio!</p>';
}
function finalizarPedido(){
  if(!carrinho.length){aviso("Adicione pelo menos um produto ao carrinho.");return;}
  const usuario=JSON.parse(localStorage.getItem("burgerHouseUsuario")||"null");
  if(!usuario){abrirModal();aviso("Entre ou crie uma conta para continuar.");return;}
  const endereco=$("endereco").value.trim();if(endereco.length<8){$("endereco").focus();aviso("Informe um endereço de entrega válido.");return;}
  const pagamento=$("pagamento").value;
  const total=carrinho.reduce((s,i)=>s+i.preco*i.quantidade,0)+5;
  const resumo=carrinho.map(i=>`${i.quantidade}x ${i.nome}`).join(", ");
  alert(`PEDIDO DEMONSTRATIVO\n\nCliente: ${usuario.nome}\nItens: ${resumo}\nEndereço: ${endereco}\nPagamento escolhido: ${pagamento}\nTotal: R$ ${formatar(total)}\n\nNenhum pagamento foi realizado e o pedido não foi enviado.`);
  carrinho=[];atualizarCarrinho();$("endereco").value="";aviso("Demonstração finalizada. Obrigado!");
}

function abrirModal(){ $("modalLogin").classList.add("open");$("modalLogin").setAttribute("aria-hidden","false"); }
function fecharModal(){ $("modalLogin").classList.remove("open");$("modalLogin").setAttribute("aria-hidden","true"); }
function atualizarModoLogin(){
  $("tituloLogin").textContent=modoCadastro?"Criar cadastro":"Entrar na conta";
  $("textoLogin").textContent=modoCadastro?"Preencha os dados para criar seu acesso demonstrativo.":"Acesse para continuar seu pedido.";
  $("nomeLogin").classList.toggle("hidden",!modoCadastro);$("labelNome").classList.toggle("hidden",!modoCadastro);
  $("nomeLogin").required=modoCadastro;$("enviarLogin").textContent=modoCadastro?"Criar conta":"Entrar";
  $("textoAlternar").textContent=modoCadastro?"Já possui uma conta?":"Ainda não tem conta?";
  $("alternarLogin").textContent=modoCadastro?"Entrar":"Criar cadastro";
}
$("formLogin").addEventListener("submit",e=>{
  e.preventDefault();const email=$("emailLogin").value.trim().toLowerCase(),senha=$("senhaLogin").value;
  const usuarios=JSON.parse(localStorage.getItem("burgerHouseUsuarios")||"{}");
  if(modoCadastro){
    const nome=$("nomeLogin").value.trim();if(nome.length<2){aviso("Informe seu nome.");return;}
    if(usuarios[email]){aviso("Este e-mail já possui cadastro.");return;}
    usuarios[email]={nome,senha};localStorage.setItem("burgerHouseUsuarios",JSON.stringify(usuarios));
    localStorage.setItem("burgerHouseUsuario",JSON.stringify({nome,email}));
  }else{
    if(!usuarios[email]||usuarios[email].senha!==senha){aviso("E-mail ou senha incorretos.");return;}
    localStorage.setItem("burgerHouseUsuario",JSON.stringify({nome:usuarios[email].nome,email}));
  }
  fecharModal();atualizarBotaoLogin();aviso("Acesso realizado com sucesso!");$("formLogin").reset();
});
function atualizarBotaoLogin(){
  const usuario=JSON.parse(localStorage.getItem("burgerHouseUsuario")||"null");
  $("abrirLogin").textContent=usuario?"Sair":"Entrar";
}
$("abrirLogin").addEventListener("click",()=>{
  if(localStorage.getItem("burgerHouseUsuario")){localStorage.removeItem("burgerHouseUsuario");atualizarBotaoLogin();aviso("Você saiu da conta.");}
  else{modoCadastro=false;atualizarModoLogin();abrirModal();}
});
$("alternarLogin").addEventListener("click",()=>{modoCadastro=!modoCadastro;atualizarModoLogin();});
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",fecharModal));
$("modalLogin").addEventListener("click",e=>{if(e.target===$("modalLogin"))fecharModal();});
$("filtros").addEventListener("click",e=>{
  const btn=e.target.closest("[data-categoria]");if(!btn)return;
  categoriaAtual=btn.dataset.categoria;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));renderizarProdutos();
});
$("campoBusca").addEventListener("input",renderizarProdutos);
$("irCarrinho").addEventListener("click",()=>$("carrinho").scrollIntoView({behavior:"smooth"}));
$("finalizarPedido").addEventListener("click",finalizarPedido);
$("formNewsletter").addEventListener("submit",e=>{e.preventDefault();aviso("Cadastro demonstrativo realizado!");e.target.reset();});
$("menuToggle").addEventListener("click",()=>$("navLinks").classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>$("navLinks").classList.remove("open")));

// Carrossel com navegação manual e troca automática.
let slideAtual=0;
const slides=[...document.querySelectorAll(".slide")],dots=[...document.querySelectorAll(".dot")];
function mostrarSlide(indice){slideAtual=(indice+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle("active",i===slideAtual));dots.forEach((d,i)=>d.classList.toggle("active",i===slideAtual));}
$("slidePrev").addEventListener("click",()=>mostrarSlide(slideAtual-1));
$("slideNext").addEventListener("click",()=>mostrarSlide(slideAtual+1));
dots.forEach((d,i)=>d.addEventListener("click",()=>mostrarSlide(i)));
setInterval(()=>mostrarSlide(slideAtual+1),6000);

renderizarProdutos();atualizarCarrinho();atualizarBotaoLogin();atualizarModoLogin();
