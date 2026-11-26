const checkoutContent = document.querySelector('#checkout-content');
let carrinho = JSON.parse(localStorage.getItem('urbannest-carrinho')) || [];
let frete = 0;
let cupomAplicado = null;

const cupons = {
  BEMVINDO10: { tipo: 'percentual', valor: 10, descricao: '10% de desconto' },
  URBAN15: { tipo: 'percentual', valor: 15, minimo: 100, descricao: '15% de desconto' },
  DESCONTO20: { tipo: 'fixo', valor: 20, minimo: 150, descricao: 'R$ 20,00 de desconto' },
  FRETEGRATIS: { tipo: 'frete', descricao: 'frete grátis' }
};

function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function subtotalCarrinho() {
  return carrinho.reduce((total, item) => total + item.preco * item.quantidade, 0);
}

function renderizarResumo() {
  const subtotal = subtotalCarrinho();
  const pagamentoSelecionado = document.querySelector('input[name="pagamento"]:checked');
  let descontoPix = pagamentoSelecionado && pagamentoSelecionado.value === 'pix' ? subtotal * 0.05 : 0;
  let descontoCupom = 0;
  let freteFinal = frete;

  if (cupomAplicado) {
    if (cupomAplicado.tipo === 'percentual') {
      descontoCupom = subtotal * (cupomAplicado.valor / 100);
    }
    if (cupomAplicado.tipo === 'fixo') {
      descontoCupom = Math.min(cupomAplicado.valor, subtotal);
    }
    if (cupomAplicado.tipo === 'frete') {
      freteFinal = 0;
    }
  }

  const descontoTotal = descontoPix + descontoCupom;
  const total = Math.max(0, subtotal + freteFinal - descontoTotal);
  document.querySelector('#summary-items').innerHTML = carrinho.map(item => `
    <div class="summary-item">
      <div><strong>${item.nome}</strong><span>${item.quantidade} unidade(s)</span></div>
      <strong>${formatarPreco(item.preco * item.quantidade)}</strong>
    </div>
  `).join('');
  document.querySelector('#summary-subtotal').textContent = formatarPreco(subtotal);
  document.querySelector('#summary-discount').textContent = descontoTotal > 0 ? `- ${formatarPreco(descontoTotal)}` : formatarPreco(0);
  document.querySelector('#summary-shipping').textContent = freteFinal === 0 ? 'Grátis' : formatarPreco(freteFinal);
  document.querySelector('#summary-total').textContent = formatarPreco(total);
  const pixAmount = document.querySelector('#pix-amount');
  if (pixAmount) {
    pixAmount.textContent = formatarPreco(total);
  }
}

function atualizarFrete(valor) {
  frete = Number(valor);
  renderizarResumo();
}

function atualizarPagamento() {
  const forma = document.querySelector('input[name="pagamento"]:checked').value;
  document.querySelector('#card-fields').classList.toggle('is-visible', forma === 'cartao');
  document.querySelector('#pix-fields').classList.toggle('is-visible', forma === 'pix');
  document.querySelector('#boleto-fields').classList.toggle('is-visible', forma === 'boleto');
  renderizarResumo();
}

function aplicarCupom(event) {
  event.preventDefault();
  const campo = document.querySelector('#coupon-code');
  const mensagem = document.querySelector('#coupon-message');
  const codigo = campo.value.trim().toUpperCase();
  const cupom = cupons[codigo];
  const subtotal = subtotalCarrinho();

  if (!cupom) {
    mensagem.textContent = 'Cupom inválido ou expirado.';
    mensagem.className = 'coupon-message error';
    return;
  }

  if (cupom.minimo && subtotal < cupom.minimo) {
    mensagem.textContent = `Este cupom exige compras a partir de ${formatarPreco(cupom.minimo)}.`;
    mensagem.className = 'coupon-message error';
    return;
  }

  cupomAplicado = { ...cupom, codigo };
  campo.value = codigo;
  campo.readOnly = true;
  document.querySelector('#coupon-apply').textContent = 'Remover';
  mensagem.textContent = `Cupom ${codigo} aplicado: ${cupom.descricao}.`;
  mensagem.className = 'coupon-message success';
  renderizarResumo();
}

function alternarCupom(event) {
  if (!cupomAplicado) {
    aplicarCupom(event);
    return;
  }

  event.preventDefault();
  cupomAplicado = null;
  const campo = document.querySelector('#coupon-code');
  campo.value = '';
  campo.readOnly = false;
  document.querySelector('#coupon-apply').textContent = 'Aplicar';
  const mensagem = document.querySelector('#coupon-message');
  mensagem.textContent = 'Cupom removido.';
  mensagem.className = 'coupon-message';
  renderizarResumo();
}

function mascaraCep(event) {
  event.target.value = event.target.value.replace(/\D/g, '').slice(0, 8).replace(/(\d{5})(\d)/, '$1-$2');
}

function mascaraCartao(event) {
  event.target.value = event.target.value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
}

function copiarPix() {
  const codigo = document.querySelector('.pix-code code').textContent;
  navigator.clipboard.writeText(codigo).then(() => {
    const botao = document.querySelector('.copy-pix');
    botao.textContent = 'Código copiado';
    setTimeout(() => {
      botao.textContent = 'Copiar código';
    }, 1800);
  });
}

function confirmarPedido(event) {
  event.preventDefault();
  const form = event.target;
  const dados = new FormData(form);
  const pedido = Math.floor(100000 + Math.random() * 900000);
  const nome = dados.get('nome').split(' ')[0];
  const formaPagamento = dados.get('pagamento');
  const totalPedido = document.querySelector('#summary-total').textContent;
  let instrucoesPagamento = '';

  if (formaPagamento === 'pix') {
    instrucoesPagamento = `
      <div class="confirmation-payment pix-payment-box">
        <div>
          <span class="payment-badge">PAGAMENTO PIX</span>
          <h3>Finalize seu pagamento</h3>
          <p>Escaneie o QR code abaixo no aplicativo do seu banco para concluir o pagamento.</p>
          <p><strong>Chave Pix (celular): +55 17 98152-3383</strong></p>
          <strong>Valor: ${totalPedido}</strong>
        </div>
        <div class="fake-qr" aria-label="QR code demonstrativo do Pix"></div>
        <div class="pix-code">
          <span>Código Pix copia e cola</span>
          <code>00020126580014BR.GOV.BCB.PIX0136urbannest-pagamento-demonstrativo520400005303986540579.905802BR5920URBANNEST STORE6009SAO PAULO62070503***6304ABCD</code>
          <button type="button" class="copy-pix" onclick="copiarPix()">Copiar código</button>
        </div>
        <small class="demo-warning">QR code demonstrativo: o pagamento real ainda não está conectado a um gateway.</small>
      </div>
    `;
  } else if (formaPagamento === 'cartao') {
    instrucoesPagamento = `
      <div class="confirmation-payment payment-instructions delivery-payment">
        <strong>Pagamento na entrega</strong>
        <p>Seu pedido será pago quando a encomenda chegar, diretamente ao entregador.</p>
        <p>Aceitamos cartão de crédito, cartão de débito ou dinheiro.</p>
        <small>Deixe o meio de pagamento preparado para o momento do recebimento.</small>
      </div>
    `;
  } else {
    instrucoesPagamento = `
      <div class="confirmation-payment payment-instructions">
        <strong>Boleto bancário</strong>
        <p>Seu boleto demonstrativo foi gerado para o pedido.</p>
        <p>A compensação pode levar até 2 dias úteis. O envio será liberado após a confirmação.</p>
      </div>
    `;
  }

  localStorage.removeItem('urbannest-carrinho');
  checkoutContent.innerHTML = `
    <div class="checkout-empty">
      <h2>Pedido confirmado, ${nome}!</h2>
      <p>Recebemos seu pedido #${pedido}. Enviaremos as atualizações para ${dados.get('email')}.</p>
      ${instrucoesPagamento}
      <p class="checkout-message">Obrigado por comprar na UrbanNest.</p>
      <a class="btn" href="index.html#produtos">Continuar comprando</a>
    </div>
  `;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

if (carrinho.length === 0) {
  checkoutContent.innerHTML = `
    <div class="checkout-empty">
      <h2>Seu carrinho está vazio</h2>
      <p>Adicione um produto antes de finalizar a compra.</p>
      <a class="btn" href="index.html#produtos">Voltar para produtos</a>
    </div>
  `;
} else {
  checkoutContent.innerHTML = `
    <form id="checkout-form">
      <div class="checkout-layout">
        <div>
          <section class="checkout-section">
            <h2>1. Seus dados</h2>
            <div class="form-grid">
              <div class="form-field full"><label for="nome">Nome completo</label><input id="nome" name="nome" type="text" autocomplete="name" required></div>
              <div class="form-field"><label for="email">E-mail</label><input id="email" name="email" type="email" autocomplete="email" required></div>
              <div class="form-field"><label for="telefone">Telefone</label><input id="telefone" name="telefone" type="tel" autocomplete="tel" required></div>
            </div>
          </section>

          <section class="checkout-section">
            <h2>2. Endereço de entrega</h2>
            <div class="form-grid">
              <div class="form-field"><label for="cep">CEP</label><input id="cep" name="cep" inputmode="numeric" autocomplete="postal-code" required></div>
              <div class="form-field"><label for="estado">Estado</label><select id="estado" name="estado" required><option value="">Selecione</option><option>SP</option><option>RJ</option><option>MG</option><option>PR</option><option>SC</option><option>RS</option><option>BA</option><option>PE</option><option>Outro</option></select></div>
              <div class="form-field full"><label for="endereco">Rua e avenida</label><input id="endereco" name="endereco" type="text" autocomplete="street-address" required></div>
              <div class="form-field"><label for="numero">Número</label><input id="numero" name="numero" type="text" required></div>
              <div class="form-field"><label for="complemento">Complemento</label><input id="complemento" name="complemento" type="text" placeholder="Opcional"></div>
              <div class="form-field"><label for="bairro">Bairro</label><input id="bairro" name="bairro" type="text" required></div>
              <div class="form-field"><label for="cidade">Cidade</label><input id="cidade" name="cidade" type="text" required></div>
            </div>
          </section>

          <section class="checkout-section">
            <h2>3. Forma de entrega</h2>
            <div class="shipping-options">
              <label class="shipping-option"><input type="radio" name="frete" value="0" checked><span><strong>Entrega econômica · Grátis</strong><small>Receba em até 8 dias úteis</small></span></label>
              <label class="shipping-option"><input type="radio" name="frete" value="19.90"><span><strong>Entrega expressa · R$ 19,90</strong><small>Receba em até 3 dias úteis</small></span></label>
            </div>
          </section>

          <section class="checkout-section">
            <h2>4. Pagamento</h2>
            <div class="payment-options">
              <label class="payment-option"><input type="radio" name="pagamento" value="pix" checked><span><strong>Pix</strong><small>Aprovação imediata e 5% de desconto</small></span></label>
              <label class="payment-option"><input type="radio" name="pagamento" value="cartao"><span><strong>Cartão na entrega</strong><small>Pague quando a encomenda chegar</small></span></label>
              <label class="payment-option"><input type="radio" name="pagamento" value="boleto"><span><strong>Boleto bancário</strong><small>Compensação em até 2 dias úteis</small></span></label>
            </div>
            <div id="pix-fields" class="payment-fields is-visible">
              <div class="payment-instructions">
                <strong>Pix selecionado</strong>
                <p>Depois que você confirmar o pedido, o QR code e o código copia-e-cola aparecerão nesta tela.</p>
                <small>O pagamento Pix tem 5% de desconto.</small>
              </div>
            </div>
            <div id="boleto-fields" class="payment-fields">
              <div class="payment-instructions">
                <strong>Boleto bancário</strong>
                <p>Após confirmar o pedido, o boleto demonstrativo ficará disponível para impressão.</p>
                <p>A compensação pode levar até 2 dias úteis.</p>
              </div>
            </div>
            <div id="card-fields" class="payment-fields">
              <div class="payment-instructions delivery-payment">
                <strong>Pagamento na entrega</strong>
                <p>Você pagará na hora que a encomenda chegar, diretamente ao entregador.</p>
                <p>Aceitamos cartão de crédito, débito e dinheiro na entrega.</p>
                <small>Tenha o cartão ou o valor em dinheiro disponível no recebimento.</small>
              </div>
            </div>
          </section>
        </div>

        <aside class="order-summary">
          <h2>Resumo do pedido</h2>
          <div id="summary-items"></div>
          <div class="summary-line"><span>Subtotal</span><strong id="summary-subtotal"></strong></div>
          <div class="summary-line"><span>Desconto Pix</span><strong id="summary-discount">R$ 0,00</strong></div>
          <div class="summary-line"><span>Frete</span><strong id="summary-shipping"></strong></div>
          <div class="coupon-box">
            <label for="coupon-code">Cupom de desconto</label>
            <div class="coupon-form">
              <input id="coupon-code" type="text" placeholder="Digite seu cupom" autocomplete="off">
              <button id="coupon-apply" type="button">Aplicar</button>
            </div>
            <p id="coupon-message" class="coupon-message" aria-live="polite"></p>
            <small>Teste: BEMVINDO10, URBAN15, DESCONTO20 ou FRETEGRATIS</small>
          </div>
          <div class="summary-line total"><strong>Total</strong><strong id="summary-total"></strong></div>
          <button class="place-order" type="submit">Confirmar pedido</button>
          <p class="checkout-message">🔒 Seus dados são protegidos durante o preenchimento.</p>
        </aside>
      </div>
    </form>
  `;

  document.querySelectorAll('input[name="frete"]').forEach(input => input.addEventListener('change', event => atualizarFrete(event.target.value)));
  document.querySelectorAll('input[name="pagamento"]').forEach(input => input.addEventListener('change', atualizarPagamento));
  document.querySelector('#cep').addEventListener('input', mascaraCep);
  document.querySelector('#checkout-form').addEventListener('submit', confirmarPedido);
  document.querySelector('#coupon-apply').addEventListener('click', alternarCupom);
  renderizarResumo();
}