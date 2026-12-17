/* =====================================================
   BURGUER HOUSE - CADASTRO DE PRODUTOS
===================================================== */

const produtosDaLoja = [

    // HAMBÚRGUERES
    {
        id: 1,
        nome: "Classic Burger",
        categoria: "Hambúrgueres",
        descricao: "Hambúrguer artesanal, queijo, alface e molho especial.",
        preco: 24.90,
        imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800"
    },
    {
        id: 2,
        nome: "Bacon House",
        categoria: "Hambúrgueres",
        descricao: "Hambúrguer artesanal com bacon crocante e cheddar.",
        preco: 29.90,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_k_cjaaylTzRd9w970A9kmXWdNtmGpSxKk6WpQRy6Ft3GWOU73uKyUkY&s=10"
    },
    {
        id: 3,
        nome: "Duplo Cheddar",
        categoria: "Hambúrgueres",
        descricao: "Dois hambúrgueres, cheddar cremoso e pão brioche.",
        preco: 34.90,
        imagem: "https://cdn.vucasolution.com.br/upload/w_300/https://gryyplgyeyqb.compat.objectstorage.sa-saopaulo-1.oraclecloud.com/vuca-cdn/blacktruck/arqs/produtos/fzkivjxfzh1urzkq1n2w.png"
    },
    {
        id: 4,
        nome: "Chicken Burger",
        categoria: "Hambúrgueres",
        descricao: "Frango empanado, queijo, alface e molho especial.",
        preco: 27.90,
        imagem: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800"
    },

    // ACOMPANHAMENTOS
    {
        id: 5,
        nome: "Batata Frita",
        categoria: "Acompanhamentos",
        descricao: "Porção de batatas fritas crocantes.",
        preco: 16.90,
        imagem: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800"
    },
    {
        id: 6,
        nome: "Batata com Cheddar",
        categoria: "Acompanhamentos",
        descricao: "Batatas fritas com cheddar cremoso.",
        preco: 22.90,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnIIJOoICVkVRqnCpPt9tZE4HhQ6-n9VO3cVUoMA8QoA&s=10"
    },
    {
        id: 9,
        nome: "Onion Rings",
        categoria: "Acompanhamentos",
        descricao: "Anéis de cebola empanados e crocantes.",
        preco: 18.90,
        imagem: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=800"
    },

    // BEBIDAS
    {
        id: 7,
        nome: "Refrigerante 2L Coca-Cola",
        categoria: "Bebidas",
        descricao: "Refrigerante gelado de 2L.",
        preco: 15.90,
        imagem: "https://fabricadebolovoalzira.multiappbrasil.tec.br/_core/_uploads/287/2026/07/1143030726keabigj3j0_thumb.jpeg"
    },
    {
        id: 8,
        nome: "Refrigerante 2L Pepsi",
        categoria: "Bebidas",
        descricao: "Pepsi gelada de 2L.",
        preco: 12.90,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYgXcCb_AOnCiZIvLGCs--OX4bRLTci3AFfTjHWQlTPedWQvnt-lwlyZk&s=10"
    },

    {
        id: 10,
        nome: "Refrigerante Pepsi",
        categoria: "Bebidas",
        descricao: "Refrigerante sabor cola, servido bem gelado.",
        preco: 7.00,
        imagem: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=800"
    },
    {
        id: 11,
        nome: "Refrigerante Coca-Cola",
        categoria: "Bebidas",
        descricao: "Refrigerante de guaraná em lata.",
        preco: 6.90,
        imagem: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=800"
    },
    {
        id: 12,
        nome: "Refrigerante Fánta Laranja",
        categoria: "Bebidas",
        descricao: "Refrigerante refrescante sabor laranja.",
        preco: 6.90,
        imagem: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=800"
    },

    {
        id: 13,
        nome: "Milkshake de Chocolate",
        categoria: "Bebidas",
        descricao: "Milkshake cremoso com sabor de chocolate.",
        preco: 16.90,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4NAKdsdWCu3mL3cYezJlV0p7ZQojobfhX_i2o3Rxnkw1B2fR-GbfAvvqQ&s=10"
    },
    {
        id: 14,
        nome: "Milkshake de Morango",
        categoria: "Bebidas",
        descricao: "Milkshake de morango com textura cremosa.",
        preco: 16.90,
        imagem: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=800"
    },
    {
        id: 15,
        nome: "Milkshake de Oréo",
        categoria: "Bebidas",
        descricao: "Milkshake de Oréo",
        preco: 18.90,
        imagem: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800"
    }

];