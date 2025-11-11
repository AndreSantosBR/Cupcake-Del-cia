// Dados dos Cupcakes (simulando um banco de dados)
const produtos = [
    { id: 1, nome: "Cupcake de Baunilha", preco: 7.50, imagem: "baunilha.jpg" },
    { id: 2, nome: "Cupcake de Chocolate", preco: 8.00, imagem: "chocolate.jpg" },
    { id: 3, nome: "Cupcake Red Velvet", preco: 9.50, imagem: "redvelvet.jpg" },
    { id: 4, nome: "Cupcake de Limão", preco: 7.00, imagem: "limao.jpg" }
];

// Carrinho e Total
let carrinho = [];
let totalCarrinho = 0;

const produtosContainer = document.getElementById('produtos');
const contadorCarrinhoSpan = document.getElementById('contador-carrinho');
const totalCarrinhoSpan = document.getElementById('total-carrinho');

/**
 * Atualiza o HTML do contador e do total do carrinho.
 */
function atualizarCarrinhoUI() {
    const totalItens = carrinho.length;
    totalCarrinho = carrinho.reduce((acc, item) => acc + item.preco, 0);

    contadorCarrinhoSpan.textContent = totalItens;
    totalCarrinhoSpan.textContent = totalCarrinho.toFixed(2);
}

/**
 * Cria o cartão de um cupcake.
 * @param {object} produto - O objeto do produto.
 */
function criarCardProduto(produto) {
    const card = document.createElement('div');
    card.classList.add('cupcake-card');
    card.innerHTML = `
        <img src="${produto.imagem}" alt="${produto.nome}" onerror="this.onerror=null; this.src='

[Image of a delicious cupcake]
'">
        <h3>${produto.nome}</h3>
        <p>R$ ${produto.preco.toFixed(2)}</p>
        <button onclick="adicionarAoCarrinho(${produto.id})">Adicionar</button>
    `;
    // Adicionar um botão de remover apenas para demonstração
    // Em um app real, o remover geralmente fica na visualização do carrinho.
    // card.querySelector('img').onerror = function() { this.src=''; };
    // O tag de imagem acima serve como um substituto caso as imagens não existam no seu ambiente local.
    
    produtosContainer.appendChild(card);
}

/**
 * Adiciona um produto ao carrinho.
 * @param {number} produtoId - ID do produto a ser adicionado.
 */
function adicionarAoCarrinho(produtoId) {
    const produto = produtos.find(p => p.id === produtoId);
    if (produto) {
        carrinho.push(produto);
        atualizarCarrinhoUI();
        console.log(`${produto.nome} adicionado. Carrinho atual:`, carrinho);
    }
}

/**
 * Função de inicialização: Carrega os produtos na tela.
 */
function carregarProdutos() {
    produtos.forEach(criarCardProduto);
    atualizarCarrinhoUI(); // Inicializa o contador
}

// Inicia a aplicação
carregarProdutos();