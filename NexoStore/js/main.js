const produtos = [
  ['Eletrônicos', 'Tecnologia para acompanhar sua rotina', [
    ['Smartphone X12', 'Desempenho, câmera incrível e bateria duradoura.', 2399, '1511707171634-5f897ff02aa9', 80],
    ['Notebook Ultra', 'Perfeito para trabalho, estudos e lazer.', 4799, '1496181133206-80ce9b88a853', 80],
    ['Relógio Smart', 'Monitoramento de saúde e notificações inteligentes.', 599.90, '1546868871-7041f2a55e12', 80],
    ['Fone Bluetooth Pro', 'Som imersivo e liberdade para acompanhar sua rotina.', 199.90, '1505740420928-5e560c06d30e', 80],
    ['Tablet Vision', 'Tela ampla e desempenho para estudar e se divertir.', 899.90, '1544244015-0df4b3ffc6b0', 80],
    ['Caixa de Som Pulse', 'Potência e qualidade sonora para seus melhores momentos.', 249.90, '1589003077984-894e133dabab', 80],
    ['Câmera Compacta', 'Registre viagens e momentos especiais com praticidade.', 1299.90, '1516035069371-29a1b244cc32', 80],
    ['Power Bank Turbo', 'Bateria extra para manter seus dispositivos sempre prontos.', 119.90, '1625842268584-8f3296236761', 80]
  ]],
  ['Roupas', 'Peças para expressar seu estilo', [
    ['Camiseta Premium', '100% algodão, confortável e moderna.', 79.90, '1521572163474-6864f9cf17ab', 80],
    ['Jaqueta Street', 'Estilo urbano com acabamento premium.', 229.90, '1551028719-00167b16eac5', 85],
    ['Calça Cargo Urban', 'Modelagem prática e resistente para um visual moderno.', 159.90, '1473966968600-fa801b869a1a', 80],
    ['Moletom Essential', 'Conforto e estilo para os dias mais frescos.', 139.90, '1556821840-3a63f95609a7', 80],
    ['Vestido Midi Casual', 'Leveza e elegância para diferentes ocasiões.', 189.90, '1566174053879-31528523f8ae', 80],
    ['Boné Urban', 'Acessório versátil para completar seu estilo.', 59.90, '1521369909029-2afed882baee', 80],
    ['Short Jeans Classic', 'Peça casual com caimento confortável e moderno.', 99.90, '1542272604-787c3835535d', 80]
  ]],
  ['Calçados', 'Conforto para todos os seus passos', [
    ['Tênis Urban', 'Ideal para o dia a dia com máximo conforto.', 299.90, '1542291026-7eec264c27ff', 80],
    ['Bota Texana', 'Estilo marcante e acabamento resistente para compor seu visual.', 349.90, '1520639888713-7851133b1ed0', 80],
    ['Botina de Trabalho', 'Proteção, firmeza e conforto para a rotina de trabalho.', 189.90, '1608256246200-53e635b5b65f', 80],
    ['Chinelos Urban', 'Leveza e conforto para aproveitar todos os momentos.', 49.90, '1603487742131-4160ec999306', 80],
    ['Sandália Casual', 'Conforto e delicadeza para os dias ensolarados.', 119.90, '1543163521-1bf539c55dd2', 80],
    ['Mocassim Classic', 'Elegância e praticidade para o trabalho ou passeio.', 239.90, '1560343090-f0409e92791a', 80],
    ['Slide Comfort', 'Calçado leve para relaxar com conforto o dia todo.', 69.90, '1525966222134-fcfa99b8ae77', 80],
    ['Tênis Running', 'Amortecimento e estabilidade para seus treinos.', 329.90, '1552674605-db6ffd4facb5', 80],
    ['Coturno Adventure', 'Resistência e personalidade para qualquer caminho.', 389.90, '1560769629-975ec94e6a86', 80]
  ]]
];

const precos = Object.fromEntries(produtos.flatMap(([, , itens]) => itens.map(([nome, , preco]) => [nome, preco])));

function renderizarProdutos() {
  const lista = document.querySelector('#lista-produtos');
  if (!lista) return;

  lista.innerHTML = produtos.map(([categoria, descricao, itens]) => `
    <div class="categoria-produtos">
      <div class="categoria-cabecalho"><h3>${categoria}</h3><span>${descricao}</span></div>
      <div class="grid">
        ${itens.map(([nome, resumo, preco, imagem, qualidade]) => `
          <div class="card">
            <div class="photo"><img src="https://images.unsplash.com/photo-${imagem}?auto=format&fit=crop&w=900&q=${qualidade}" alt="${nome}"></div>
            <div class="card-content">
              <h3>${nome}</h3><p>${resumo}</p>
              <div class="price">${formatarPreco(preco)}</div>
              <button onclick="abrirProduto('${nome}')">Comprar</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function abrirProduto(produto) {
  window.location.href = `produto.html?produto=${encodeURIComponent(produto)}`;
}

let carrinho = JSON.parse(localStorage.getItem('urbannest-carrinho')) || [];

function comprar(produto) {
  const itemExistente = carrinho.find(item => item.nome === produto);

  if (itemExistente) {
    itemExistente.quantidade += 1;
  } else {
    carrinho.push({ nome: produto, preco: precos[produto], quantidade: 1 });
  }

  salvarCarrinho();
  atualizarCarrinho();
  openCart();
}

const contatoForm = document.querySelector('#contato-form');
if (contatoForm) {
  contatoForm.addEventListener('submit', event => {
    event.preventDefault();
    document.querySelector('#contato-status').textContent = 'Mensagem enviada! Em breve, retornaremos seu contato.';
    contatoForm.reset();
  });
}

function salvarCarrinho() {
  localStorage.setItem('urbannest-carrinho', JSON.stringify(carrinho));
}

function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function atualizarCarrinho() {
  const quantidade = carrinho.reduce((total, item) => total + item.quantidade, 0);
  const contador = document.querySelector('#cart-count');
  const itens = document.querySelector('#cart-items');
  const total = document.querySelector('#cart-total');

  contador.textContent = quantidade;

  if (carrinho.length === 0) {
    itens.innerHTML = '<p class="cart-empty">Seu carrinho está vazio.</p>';
    total.textContent = formatarPreco(0);
    return;
  }

  itens.innerHTML = carrinho.map((item, indice) => `
    <div class="cart-item">
      <div>
        <strong>${item.nome}</strong>
        <span>${item.quantidade} x ${formatarPreco(item.preco)}</span>
      </div>
      <button class="remove-item" onclick="removerItem(${indice})" aria-label="Remover ${item.nome}">&times;</button>
    </div>
  `).join('');

  const valorTotal = carrinho.reduce((valor, item) => valor + item.preco * item.quantidade, 0);
  total.textContent = formatarPreco(valorTotal);
}

function removerItem(indice) {
  carrinho.splice(indice, 1);
  salvarCarrinho();
  atualizarCarrinho();
}

function openCart() {
  document.querySelector('#cart-modal').classList.add('is-open');
  document.querySelector('#cart-modal').setAttribute('aria-hidden', 'false');
  atualizarCarrinho();
}

function closeCart() {
  document.querySelector('#cart-modal').classList.remove('is-open');
  document.querySelector('#cart-modal').setAttribute('aria-hidden', 'true');
}

function finalizarCompra() {
  if (carrinho.length === 0) {
    return;
  }

  window.location.href = 'checkout.html';
}

document.querySelector('#cart-modal').addEventListener('click', event => {
  if (event.target.id === 'cart-modal') {
    closeCart();
  }
});

atualizarCarrinho();
renderizarProdutos();
