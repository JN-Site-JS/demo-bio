/* JS comum a todos os templates: menu do celular + mapa sob demanda.
   Cada parte fica entre { } para as variáveis não "vazarem" para o resto do arquivo. */
{
  const botao = document.querySelector('.menu-botao');
  const menu = document.querySelector('.menu');
  if (botao && menu) {
    const definir = (aberto) => {
      botao.setAttribute('aria-expanded', String(aberto));
      botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
      menu.classList.toggle('aberto', aberto);
    };
    botao.addEventListener('click', () => definir(botao.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) definir(false); });
  }
}
{
  // O mapa do Google pesa ~1 MB. Só carregamos quando a pessoa clica:
  // a página abre muito mais rápido (e a nota do Lighthouse agradece).
  document.querySelectorAll('[data-mapa]').forEach((caixa) => {
    caixa.querySelector('button').addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = caixa.dataset.mapa;
      iframe.title = 'Mapa com a localização';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.allowFullscreen = true;
      caixa.replaceChildren(iframe);
    });
  });
}
