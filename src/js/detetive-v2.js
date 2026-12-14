// Detetive Musical v2 — caso 1 conduzido como investigação (14/12/2026, Muse).
// Desenho a partir da pesquisa de jogos de dedução: evidência bruta, caderno do jogador,
// interrogatório com "apresentar pista" (muda o depoimento), acusação-frase validada
// EM BLOCO com custo de Confiança e 3 finais. Só roda no caso 1; os demais casos
// seguem no motor original. window.__DET_V2 é ligado na página antes do motor.
(function () {
  'use strict';
  var qs2 = new URLSearchParams(location.search);
  if (qs2.get('modo') === 'rapido') return;
  if (qs2.get('caso') && qs2.get('caso') !== '1') return;

  var CAPAS = (window.DET_ARTE && window.DET_ARTE.capas) || {};
  var SUSPEITOS = [
    { id: 'acabou-chorare', nome: 'Acabou Chorare', de: 'Novos Baianos (1972)' },
    { id: 'clube-da-esquina', nome: 'Clube da Esquina', de: 'Milton Nascimento & Lô Borges (1972)' },
    { id: 'transa', nome: 'Transa', de: 'Caetano Veloso (1972)' },
    { id: 'india', nome: 'Índia', de: 'Gal Costa (1973)' },
    { id: 'krig-ha-bandolo', nome: 'Krig-ha, Bandolo!', de: 'Raul Seixas (1973)' },
    { id: 'a-tabua-de-esmeralda', nome: 'A Tábua de Esmeralda', de: 'Jorge Ben Jor (1974)' }
  ];
  var PISTAS = [
    { id: 'vitrola', tipo: 'audio', titulo: 'A vitrola tocou sozinha',
      texto: 'Na noite do sumiço, a vitrola da Coleção ligou sozinha às 23h. Aperte o play e ouça o começo do disco: antes de qualquer guitarra, é percussão — pandeiro, cuíca, berimbau. O disco sumido nasce numa roda de samba.',
      audio: '/audio/detetive-audio-pista.mp3', voz: '/audio/bruxa-pista1.mp3' },
    { id: 'joao', tipo: 'texto', titulo: 'A visita da madrugada',
      texto: 'Uma noite, João Gilberto apareceu na casa da banda e tocou até de manhã. O recado dele foi um só: voltem para o Brasil. A banda obedeceu — e o disco sumido é o dessa volta.',
      voz: '/audio/bruxa-pista2.mp3' },
    { id: 'assis', tipo: 'texto', titulo: 'A canção do avô',
      texto: 'O disco abre com uma canção antiga de Assis Valente, sobre o Brasil e um pandeiro: é a banda prestando contas ao avô do samba antes de ligar os amplificadores.',
      voz: '/audio/bruxa-pista3.mp3' },
    { id: 'pepeu', tipo: 'texto', titulo: 'A guitarra no meio do samba',
      texto: 'No meio do samba mora um dos guitarristas mais elétricos do país, com solos que cortam a roda ao meio. Samba de um lado, guitarra berrando do outro.',
      voz: '/audio/bruxa-pista4.mp3' }
  ];
  var ESCONDERIJOS = [
    { id: 'case-violao-bruxa', nome: 'No case do violão da Bruxa' },
    { id: 'camarim-espelho', nome: 'Atrás do espelho do camarim' },
    { id: 'prateleira-jazz', nome: 'Na prateleira de jazz' },
    { id: 'caixa-fitas', nome: 'Na caixa de fitas da Criatura' }
  ];
  var PROVAS = [
    { id: 'habito', nome: 'O Colecionador confirmou o hábito da Bruxa' },
    { id: 'percussao', nome: 'A percussão da faixa de abertura' },
    { id: 'visita', nome: 'A visita do João Gilberto' }
  ];
  var SOL = { album: 'acabou-chorare', esconderijo: 'case-violao-bruxa', prova: 'habito' };

  var E = { lugar: 'mesa', pistas: {}, riscados: {}, coracoes: 3, confessou: false, fim: false, tocouTrilha: false };
  var root, trilha = null, vozAtual = null;

  function esc(t) { return String(t || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function voz(src) { try { if (vozAtual) { vozAtual.pause(); } vozAtual = new Audio(src); vozAtual.volume = 0.95; vozAtual.play().catch(function () {}); } catch (e) {} }
  function ligaTrilha() { if (E.tocouTrilha) return; E.tocouTrilha = true; try { trilha = new Audio((window.DET_ARTE || {}).trilha || '/audio/tema-detetive.mp3'); trilha.loop = true; trilha.volume = 0.30; trilha.play().catch(function () {}); } catch (e) {} }
  function nPistas() { return PISTAS.filter(function (p) { return E.pistas[p.id]; }).length; }

  function guiaTxt() {
    if (E.fim) return 'Caso encerrado. A Bruxa está orgulhosa — do jeito dela.';
    if (E.lugar === 'mesa') return nPistas() < 4 ? 'Revele as pistas da mesa, uma a uma. A primeira é pra OUVIR: aperte o play da vitrola.' : 'Mesa completa. Agora vai aos Depoimentos: tem gente que muda de conversa quando vê a pista certa.';
    if (E.lugar === 'depo') return E.confessou ? 'O Colecionador abriu o jogo. Junta tudo e vai pra Acusação: a frase inteira, de uma vez.' : 'Conversa com os dois. E quando tiver a pista do Assis Valente, APRESENTA ela pro Colecionador: o botão aparece na conversa.';
    return 'Monta a frase inteira: qual disco, onde está, e a prova. O caso só valida o conjunto — errar custa um coração de Confiança.';
  }

  function render() {
    var cor = ''; for (var i = 0; i < 3; i++) cor += '<span class="d2-cor' + (i < E.coracoes ? '' : ' off') + '">♥</span>';
    root.innerHTML =
      '<div class="d2-topo"><div><p class="d2-rotulo">Caso nº 1 · investigação conduzida</p>' +
      '<h2 class="d2-titulo">O disco que sumiu da Coleção</h2></div>' +
      '<div class="d2-confianca" title="Confiança da Coleção em você"><small>Confiança</small>' + cor + '</div></div>' +
      '<div class="d2-guia"><img src="/img/personagens/bruxa.webp" alt="A Bruxa"><p><b>A Bruxa:</b> ' + esc(guiaTxt()) + '</p></div>' +
      '<nav class="d2-lugares">' +
      ['mesa', 'depo', 'acusacao'].map(function (l) {
        var nome = { mesa: 'A Mesa de Evidências', depo: 'Depoimentos', acusacao: 'Acusação' }[l];
        var trava = l === 'acusacao' && !(nPistas() >= 3 && E.confessou);
        return '<button type="button" data-lugar="' + l + '"' + (E.lugar === l ? ' class="on"' : '') + (trava ? ' disabled title="Junte pistas e o depoimento-chave antes"' : '') + '>' + nome + (trava ? ' 🔒' : '') + '</button>';
      }).join('') + '</nav>' +
      '<div class="d2-palco">' + (E.lugar === 'mesa' ? palcoMesa() : E.lugar === 'depo' ? palcoDepo() : palcoAcusacao()) + '</div>' +
      caderno();
    ligaEventos();
  }

  function palcoMesa() {
    var h = '<div class="d2-pistas">' + PISTAS.map(function (p, i) {
      if (!E.pistas[p.id]) return '<button type="button" class="d2-pista fechada" data-pista="' + p.id + '"><b>Pista ' + (i + 1) + '</b><span>Revelar</span></button>';
      return '<article class="d2-pista aberta"><b>' + esc(p.titulo) + '</b><p>' + esc(p.texto) + '</p>' +
        (p.audio ? '<audio controls preload="none" src="' + p.audio + '"></audio>' : '') + '</article>';
    }).join('') + '</div>';
    h += '<h3 class="d2-sub">Os suspeitos — risca quem as pistas eliminarem (é o TEU caderno, ninguém risca por você)</h3><div class="d2-suspeitos">' +
      SUSPEITOS.map(function (s) {
        return '<figure class="d2-sus' + (E.riscados[s.id] ? ' riscado' : '') + '"><img src="' + (CAPAS[s.id] || '') + '" alt="Capa de ' + esc(s.nome) + '"><figcaption><b>' + esc(s.nome) + '</b><small>' + esc(s.de) + '</small><button type="button" data-risca="' + s.id + '">' + (E.riscados[s.id] ? 'Desfazer risco' : 'Riscar') + '</button></figcaption></figure>';
      }).join('') + '</div>';
    return h;
  }

  function palcoDepo() {
    var temAssis = !!E.pistas.assis;
    return '<div class="d2-pessoas">' +
      '<article class="d2-pessoa"><h3>O Colecionador</h3>' +
      '<p class="d2-fala">"Eu tranquei a Coleção às 22h. Ninguém mexeu naquela prateleira depois disso. Ninguém."</p>' +
      (E.confessou
        ? '<p class="d2-fala d2-nova">"Tá bem... tá bem! A Bruxa tem um costume antigo: disco de violão, ela guarda DENTRO do case do violão dela. Diz que é pra não empenar. Se o disco é de violão... é lá que ele tá."</p><p class="d2-nota">O depoimento mudou. Isso destrava a prova da Acusação.</p>'
        : (temAssis
          ? '<button type="button" class="d2-apresenta" id="d2-apresenta">Apresentar a pista: a canção do Assis Valente</button><p class="d2-nota">Ele garante que ninguém mexeu. Mas a pista 3 diz que o disco é de uma banda de violões... e quem guarda os violões aqui é a Bruxa.</p>'
          : '<p class="d2-nota">Ele não cede fácil. Talvez uma pista específica mude essa conversa — a da canção antiga, na Mesa.</p>')) +
      '</article>' +
      '<article class="d2-pessoa"><h3>A Vampira</h3>' +
      '<p class="d2-fala">"Roubo, não foi. Quem levou, levou com carinho: sem arrombar, sem pressa, e sabendo exatamente onde o disco dormia. Isso é coisa de quem é de DENTRO, meu bem."</p>' +
      '<p class="d2-nota">Cor e mundo: o culpado é íntimo da Coleção, não um estranho.</p></article></div>';
  }

  function palcoAcusacao() {
    if (E.fim) return '<div class="d2-final">' + E.fimHtml + '</div>';
    function sel(id, itens, rotulo) {
      return '<label class="d2-sel"><span>' + rotulo + '</span><select id="' + id + '"><option value="">— escolhe —</option>' +
        itens.map(function (x) { return '<option value="' + x.id + '">' + esc(x.nome || x.titulo) + '</option>'; }).join('') + '</select></label>';
    }
    return '<div class="d2-acusacao"><p class="d2-frase">A frase da acusação — o caso valida o conjunto inteiro, de uma vez:</p>' +
      '<p class="d2-monta">O disco que sumiu é <b>[ ? ]</b>, ele está escondido <b>[ ? ]</b>, e a prova do esconderijo é <b>[ ? ]</b>.</p>' +
      sel('d2-album', SUSPEITOS.map(function (s) { return { id: s.id, nome: s.nome }; }), 'Qual disco sumiu?') +
      sel('d2-esc', ESCONDERIJOS, 'Onde ele está?') +
      sel('d2-prova', PROVAS, 'Qual é a prova do esconderijo?') +
      '<button type="button" class="d2-acusar" id="d2-acusar">Acusar</button>' +
      '<p class="d2-aviso" id="d2-aviso"></p></div>';
  }

  function caderno() {
    var perg = [
      { t: 'Qual disco sumiu da Coleção?', ok: nPistas() >= 3 },
      { t: 'Quem mexeu na prateleira — e onde o disco foi parar?', ok: E.confessou },
      { t: 'Que prova sustenta o esconderijo?', ok: E.confessou }
    ];
    return '<aside class="d2-caderno"><div class="d2-abas">' +
      ['Pistas', 'Pessoas', 'Perguntas'].map(function (a, i) { return '<button type="button" data-aba="' + i + '"' + ((E.aba || 0) === i ? ' class="on"' : '') + '>' + a + '</button>'; }).join('') + '</div>' +
      '<div class="d2-aba-corpo">' +
      ((E.aba || 0) === 0
        ? (nPistas() ? PISTAS.filter(function (p) { return E.pistas[p.id]; }).map(function (p) { return '<p>• <b>' + esc(p.titulo) + '</b></p>'; }).join('') : '<p>Nenhuma pista ainda. Começa pela Mesa.</p>')
        : (E.aba || 0) === 1
          ? '<p>• <b>O Colecionador</b>: ' + (E.confessou ? 'confessou o hábito da Bruxa de guardar discos no case do violão.' : 'jura que ninguém mexeu na prateleira depois das 22h.') + '</p><p>• <b>A Vampira</b>: garante que foi alguém de dentro, com carinho e sem pressa.</p>'
          : perg.map(function (q) { return '<p>' + (q.ok ? '✓' : '○') + ' ' + esc(q.t) + '</p>'; }).join('')) +
      '</div></aside>';
  }

  function fimDeJogo() {
    var album = SUSPEITOS[0];
    var nota = E.coracoes >= 3 ? 'Investigação limpa: nem um arranhão.' : E.coracoes === 2 ? 'Resolveu suando, mas resolveu.' : 'Fechado no sufoco — a Bruxa quase perdeu a paciência.';
    E.fimHtml = '<h3>Caso fechado!</h3><p>Era <b>' + esc(album.nome) + '</b>, dos ' + esc(album.de) + ' — escondido no case do violão da Bruxa, que jura que era "só pra proteger do calor". ' + esc(nota) + '</p>' +
      '<p>As pistas, relidas: o disco nasce na percussão de roda de samba (a vitrola não mente), João Gilberto mandou a banda voltar pro Brasil, a abertura presta contas a Assis Valente e o Pepeu Gomes corta o samba com a guitarra. E o esconderijo só apareceu quando a pista certa foi apresentada a quem sabia dele.</p>' +
      '<p><a class="d2-cta" href="/jogos/detetive-musical/?caso=2">Próximo caso: o camarim da Vampira →</a></p>';
    E.fim = true; E.lugar = 'acusacao';
    voz('/audio/bruxa-acerto.mp3');
    try { if (window.Palhetas) window.Palhetas.ganha('detetive-caso', {}); } catch (e) {}
  }

  function ligaEventos() {
    root.querySelectorAll('[data-lugar]').forEach(function (b) { b.onclick = function () { E.lugar = b.getAttribute('data-lugar'); if (E.lugar === 'depo') voz('/audio/bruxa-inter.mp3'); if (E.lugar === 'acusacao') voz('/audio/bruxa-deducao.mp3'); render(); }; });
    root.querySelectorAll('[data-pista]').forEach(function (b) { b.onclick = function () { var p = PISTAS.filter(function (x) { return x.id === b.getAttribute('data-pista'); })[0]; E.pistas[p.id] = true; ligaTrilha(); if (p.voz) voz(p.voz); render(); }; });
    root.querySelectorAll('[data-risca]').forEach(function (b) { b.onclick = function () { var id = b.getAttribute('data-risca'); E.riscados[id] = !E.riscados[id]; render(); }; });
    root.querySelectorAll('[data-aba]').forEach(function (b) { b.onclick = function () { E.aba = +b.getAttribute('data-aba'); render(); }; });
    var ap = document.getElementById('d2-apresenta');
    if (ap) ap.onclick = function () { E.confessou = true; voz('/audio/bruxa-inter.mp3'); render(); };
    var ac = document.getElementById('d2-acusar');
    if (ac) ac.onclick = function () {
      var a = document.getElementById('d2-album').value, e2 = document.getElementById('d2-esc').value, p = document.getElementById('d2-prova').value;
      var aviso = document.getElementById('d2-aviso');
      if (!a || !e2 || !p) { aviso.textContent = 'A frase tá incompleta: escolhe as três partes.'; return; }
      if (a === SOL.album && e2 === SOL.esconderijo && p === SOL.prova) { fimDeJogo(); render(); return; }
      E.coracoes--; voz('/audio/bruxa-erro.mp3');
      if (E.coracoes <= 0) { E.coracoes = 1; aviso.textContent = 'A frase não fecha — e a Confiança acabou. A Bruxa te dá uma segunda volta: relê as Pessoas no caderno.'; E.aba = 1; }
      else aviso.textContent = 'A frase não fecha: alguma das três partes está errada. A Bruxa não diz qual. (-1 de Confiança)';
      render(); var av2 = document.getElementById('d2-aviso'); if (av2 && E.coracoes > 0) av2.textContent = 'A frase não fecha: alguma das três partes está errada. A Bruxa não diz qual. (-1 de Confiança)';
    };
  }

  function inicia() {
    var antigo = document.getElementById('det');
    if (antigo) antigo.style.display = 'none';
    var social = document.getElementById('det-social'); if (social) social.style.display = 'none';
    root = document.getElementById('det2');
    if (!root) return;
    root.hidden = false;
    render();
    voz('/audio/bruxa-abertura.mp3');
    var mesaVoz = setTimeout(function () { if (!E.tocouTrilha && nPistas() === 0) voz('/audio/bruxa-mesa.mp3'); }, 14000);
    root.addEventListener('click', function () { clearTimeout(mesaVoz); }, { once: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();
})();
