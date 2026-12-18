describe('Testes E2E - Burguer House', () => {
  beforeEach(() => {
    // Limpa o localStorage antes de cada teste para garantir um estado limpo
    cy.clearLocalStorage();
    cy.visit('/');
  });

  it('Deve carregar a página inicial e exibir os produtos', () => {
    cy.get('.logo').should('contain', 'BURGER HOUSE');
    cy.get('#listaProdutos .product-card').should('have.length', 15);
  });

  it('Deve navegar pelos slides do carrossel', () => {
    cy.get('.slide').eq(0).should('have.class', 'active');
    cy.get('#slideNext').click();
    cy.get('.slide').eq(1).should('have.class', 'active');
    cy.get('#slidePrev').click();
    cy.get('.slide').eq(0).should('have.class', 'active');
  });

  it('Deve filtrar produtos por categoria', () => {
    cy.get('[data-categoria="Hambúrgueres"]').click();
    cy.get('#listaProdutos .product-card').should('have.length', 4);

    cy.get('[data-categoria="Acompanhamentos"]').click();
    cy.get('#listaProdutos .product-card').should('have.length', 3);

    cy.get('[data-categoria="Bebidas"]').click();
    cy.get('#listaProdutos .product-card').should('have.length', 8);

    cy.get('[data-categoria="Todos"]').click();
    cy.get('#listaProdutos .product-card').should('have.length', 15);
  });

  it('Deve buscar um produto pelo nome', () => {
    cy.get('#campoBusca').type('Bacon');
    cy.get('#listaProdutos .product-card').should('have.length', 1);
    cy.get('#listaProdutos .product-card h3').should('contain', 'Bacon House');

    cy.get('#campoBusca').clear().type('ProdutoInexistente123');
    cy.get('#listaProdutos').should('contain', 'Nenhum produto encontrado.');
  });

  it('Deve adicionar, alterar quantidade e remover itens do carrinho', () => {
    // Adiciona o primeiro produto (Classic Burger - R$ 24,90)
    cy.get('#listaProdutos .product-card').first().find('.add-btn').click();
    cy.get('#toast').should('be.visible').and('contain', 'Classic Burger adicionado ao carrinho.');
    cy.get('#quantidade').should('contain', '1');
    cy.get('#resumoQuantidade').should('contain', '1 item');
    cy.get('#subtotal').should('contain', '24,90');
    cy.get('#total').should('contain', '29,90'); // 24,90 + 5,00 de entrega

    // Aumenta a quantidade
    cy.get('.cart-row .quantity button[aria-label="Aumentar"]').click();
    cy.get('#quantidade').should('contain', '2');
    cy.get('#subtotal').should('contain', '49,80');
    cy.get('#total').should('contain', '54,80');

    // Remove o item
    cy.get('.cart-row .remove').click();
    cy.get('#quantidade').should('contain', '0');
    cy.get('#itensCarrinho').should('contain', 'Seu carrinho está vazio');
  });

  it('Deve realizar cadastro, login, logout e finalizar um pedido', () => {
    // 1. Adiciona um produto ao carrinho
    cy.get('#listaProdutos .product-card').first().find('.add-btn').click();

    // 2. Tenta finalizar sem estar logado -> deve abrir o modal de login
    cy.get('#finalizarPedido').click();
    cy.get('#modalLogin').should('have.class', 'open');
    cy.get('#toast').should('contain', 'Entre ou crie uma conta para continuar.');

    // 3. Alterna para cadastro e cria conta
    cy.get('#alternarLogin').click();
    cy.get('#tituloLogin').should('contain', 'Criar cadastro');
    cy.get('#nomeLogin').type('Maria Teste');
    cy.get('#emailLogin').type('maria@teste.com');
    cy.get('#senhaLogin').type('123456');
    cy.get('#enviarLogin').click();

    cy.get('#modalLogin').should('not.have.class', 'open');
    cy.get('#abrirLogin').should('contain', 'Sair');

    // 4. Preenche endereço e finaliza o pedido
    const stub = cy.stub();
    cy.on('window:alert', stub);

    cy.get('#pagamento').select('Cartão de crédito');
    cy.get('#endereco').type('Rua dos Testes, 123, Restinga');
    cy.get('#finalizarPedido').click().then(() => {
      expect(stub).to.be.calledOnce;
      expect(stub.getCall(0).args[0]).to.include('PEDIDO DEMONSTRATIVO');
      expect(stub.getCall(0).args[0]).to.include('Maria Teste');
    });

    // Verifica se o carrinho foi limpo após finalizar
    cy.get('#quantidade').should('contain', '0');

    // 5. Faz logout
    cy.get('#abrirLogin').click();
    cy.get('#abrirLogin').should('contain', 'Entrar');
  });

  it('Deve enviar o formulário da newsletter', () => {
    cy.get('#formNewsletter input[type="email"]').type('cliente@teste.com');
    cy.get('#formNewsletter button').click();
    cy.get('#toast').should('be.visible').and('contain', 'Cadastro demonstrativo realizado!');
  });
});
