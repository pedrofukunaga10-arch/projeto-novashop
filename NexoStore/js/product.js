const catalogo = {
  'Camiseta Premium': {
    preco: 79.90,
    imagem: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Camiseta premium de algodão, com caimento confortável e acabamento pensado para acompanhar sua rotina com estilo.',
    caracteristicas: ['100% algodão', 'Modelagem confortável', 'Lavagem fácil', 'Disponível em vários tamanhos']
  },
  'Tênis Urban': {
    preco: 299.90,
    imagem: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Tênis versátil para o dia a dia, combinando visual urbano, conforto e leveza em cada passo.',
    caracteristicas: ['Solado emborrachado', 'Palmilha macia', 'Material resistente', 'Numeração do 34 ao 44']
  },
  'Smartphone X12': {
    preco: 2399.00,
    imagem: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Smartphone completo para trabalho, fotos, vídeos e entretenimento, com desempenho para acompanhar seu ritmo.',
    caracteristicas: ['Tela de alta resolução', 'Câmera avançada', 'Bateria de longa duração', 'Garantia de 12 meses']
  },
  'Notebook Ultra': {
    preco: 4799.00,
    imagem: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Notebook fino e potente para estudos, trabalho e lazer, com mobilidade para você produzir de qualquer lugar.',
    caracteristicas: ['Desempenho rápido', 'Tela de alta definição', 'Design leve', 'Garantia de 12 meses']
  },
  'Relógio Smart': {
    preco: 599.90,
    imagem: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Relógio inteligente para acompanhar sua saúde, seus treinos e suas notificações com praticidade.',
    caracteristicas: ['Monitoramento de saúde', 'Notificações inteligentes', 'Resistente à água', 'Bateria de longa duração']
  },
  'Fone Bluetooth Pro': {
    preco: 199.90,
    imagem: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Fone sem fio com som imersivo e conforto para acompanhar música, vídeos e chamadas.',
    caracteristicas: ['Conexão Bluetooth', 'Microfone integrado', 'Estojo com recarga', 'Até 20 horas de bateria']
  },
  'Tablet Vision': {
    preco: 899.90,
    imagem: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Tablet versátil com tela ampla para estudos, trabalho, leitura e entretenimento.',
    caracteristicas: ['Tela de alta resolução', 'Armazenamento de 128 GB', 'Bateria de longa duração', 'Garantia de 12 meses']
  },
  'Caixa de Som Pulse': {
    preco: 249.90,
    imagem: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Caixa de som portátil com potência e qualidade para animar seus momentos.',
    caracteristicas: ['Som potente', 'Conexão Bluetooth', 'Resistente a respingos', 'Até 12 horas de bateria']
  },
  'Câmera Compacta': {
    preco: 1299.90,
    imagem: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Câmera compacta para registrar viagens, encontros e momentos especiais com praticidade.',
    caracteristicas: ['Alta resolução', 'Zoom óptico', 'Tela articulada', 'Conexão Wi-Fi']
  },
  'Power Bank Turbo': {
    preco: 119.90,
    imagem: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Bateria portátil para manter seus dispositivos carregados durante o dia.',
    caracteristicas: ['Carregamento rápido', 'Duas portas USB', 'Design compacto', 'Proteção contra sobrecarga']
  },
  'Jaqueta Street': {
    preco: 229.90,
    imagem: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Jaqueta de inspiração streetwear, feita para trazer personalidade e proteção nos dias mais frescos.',
    caracteristicas: ['Tecido resistente', 'Forro confortável', 'Bolsos funcionais', 'Corte moderno']
  },
  'Calça Cargo Urban': {
    preco: 159.90,
    imagem: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Calça cargo com bolsos funcionais e modelagem confortável para um visual urbano.',
    caracteristicas: ['Tecido resistente', 'Bolsos laterais', 'Modelagem confortável', 'Disponível em vários tamanhos']
  },
  'Moletom Essential': {
    preco: 139.90,
    imagem: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Moletom macio e versátil para deixar os dias frios mais confortáveis.',
    caracteristicas: ['Tecido macio', 'Capuz ajustável', 'Bolso frontal', 'Punhos reforçados']
  },
  'Vestido Midi Casual': {
    preco: 189.90,
    imagem: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Vestido midi leve e elegante para compor produções confortáveis em diferentes ocasiões.',
    caracteristicas: ['Tecido leve', 'Caimento fluido', 'Modelagem midi', 'Disponível em vários tamanhos']
  },
  'Boné Urban': {
    preco: 59.90,
    imagem: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Boné versátil com design urbano para proteger do sol e completar o visual.',
    caracteristicas: ['Aba curva', 'Fechamento ajustável', 'Material leve', 'Design unissex']
  },
  'Short Jeans Classic': {
    preco: 99.90,
    imagem: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Short jeans casual com caimento confortável para aproveitar todos os momentos.',
    caracteristicas: ['Denim resistente', 'Cintura confortável', 'Bolsos funcionais', 'Lavagem clássica']
  },
  'Bota Texana': {
    preco: 349.90,
    imagem: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Bota texana com visual autêntico, acabamento resistente e presença para completar produções marcantes.',
    caracteristicas: ['Couro sintético resistente', 'Solado aderente', 'Cano médio', 'Numeração do 34 ao 44']
  },
  'Botina de Trabalho': {
    preco: 189.90,
    imagem: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Botina desenvolvida para oferecer estabilidade, proteção e conforto durante a jornada de trabalho.',
    caracteristicas: ['Biqueira reforçada', 'Solado antiderrapante', 'Palmilha confortável', 'Material fácil de limpar']
  },
  'Chinelos Urban': {
    preco: 49.90,
    imagem: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Chinelos leves e confortáveis para usar em casa, na praia ou nos momentos de descanso.',
    caracteristicas: ['Material leve', 'Solado flexível', 'Secagem rápida', 'Numeração do 33 ao 44']
  },
  'Sandália Casual': {
    preco: 119.90,
    imagem: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Sandália casual leve e confortável para acompanhar os dias mais ensolarados.',
    caracteristicas: ['Tiras confortáveis', 'Solado flexível', 'Material leve', 'Numeração do 34 ao 40']
  },
  'Mocassim Classic': {
    preco: 239.90,
    imagem: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Mocassim clássico que combina elegância e praticidade para diferentes ocasiões.',
    caracteristicas: ['Acabamento sofisticado', 'Palmilha macia', 'Solado aderente', 'Numeração do 34 ao 44']
  },
  'Slide Comfort': {
    preco: 69.90,
    imagem: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Slide leve e confortável para momentos de descanso e lazer.',
    caracteristicas: ['Material leve', 'Solado flexível', 'Secagem rápida', 'Numeração do 33 ao 44']
  },
  'Tênis Running': {
    preco: 329.90,
    imagem: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Tênis esportivo com amortecimento e estabilidade para seus treinos e caminhadas.',
    caracteristicas: ['Amortecimento confortável', 'Solado antiderrapante', 'Material respirável', 'Numeração do 34 ao 44']
  },
  'Coturno Adventure': {
    preco: 389.90,
    imagem: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1200&q=85',
    descricao: 'Coturno resistente com personalidade para acompanhar aventuras e produções urbanas.',
    caracteristicas: ['Material resistente', 'Solado tratorado', 'Cadarço ajustável', 'Numeração do 34 ao 44']
  }
};

const nomeProduto = new URLSearchParams(window.location.search).get('produto');
const produto = catalogo[nomeProduto];
const detalhe = document.querySelector('#produto-detalhe');

function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function adicionarAoCarrinho() {
  const carrinho = JSON.parse(localStorage.getItem('urbannest-carrinho')) || [];
  const itemExistente = carrinho.find(item => item.nome === nomeProduto);

  if (itemExistente) {
    itemExistente.quantidade += 1;
  } else {
    carrinho.push({ nome: nomeProduto, preco: produto.preco, quantidade: 1 });
  }

  localStorage.setItem('urbannest-carrinho', JSON.stringify(carrinho));
  document.querySelector('#product-message').textContent = 'Produto adicionado ao carrinho.';
}

if (!produto) {
  detalhe.innerHTML = '<div class="product-error"><h1>Produto não encontrado</h1><p>Volte para a loja e escolha um produto disponível.</p><a class="btn" href="index.html#produtos">Voltar para produtos</a></div>';
} else {
  detalhe.innerHTML = `
    <a class="product-back" href="index.html#produtos">← Voltar para produtos</a>
    <div class="product-detail">
      <img class="product-image" src="${produto.imagem}" alt="${nomeProduto}">
      <div class="product-info">
        <h1>${nomeProduto}</h1>
        <p class="product-description">${produto.descricao}</p>
        <div class="product-price">${formatarPreco(produto.preco)}</div>
        <ul class="product-features">
          ${produto.caracteristicas.map(caracteristica => `<li>${caracteristica}</li>`).join('')}
        </ul>
        <div class="purchase-details">
          <strong>Informações da compra</strong>
          <p>Pagamento seguro no cartão, Pix ou boleto.</p>
          <p>Envio para todo o Brasil. Prazo calculado no checkout.</p>
          <p>Troca garantida em até 30 dias.</p>
        </div>
        <div class="product-action">
          <button class="btn" onclick="adicionarAoCarrinho()">Adicionar ao carrinho</button>
          <p class="product-message" id="product-message" aria-live="polite"></p>
        </div>
      </div>
    </div>
  `;
}