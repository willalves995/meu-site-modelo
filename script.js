const abas = document.querySelectorAll('.aba');
const conteudos = document.querySelectorAll('.conteudo');

abas.forEach(botao => {
  botao.addEventListener('click', () => {
    abas.forEach(b => b.classList.remove('ativa'));
    conteudos.forEach(c => c.classList.remove('ativo'));

    botao.classList.add('ativa');
    document.getElementById(botao.dataset.alvo).classList.add('ativo');
  });
});
