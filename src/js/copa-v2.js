// Copa do Rock: mata-mata de discos com capas e player do Spotify e votos no Supabase.
// Sem link de loja dentro do jogo (regra da casa): o caminho é a página da banda -> matéria -> /p/<id>/.
// v2 (13/12, Claude): palco com um confronto por vez (e modo "todos"), chave em árvore espelhada,
// palpite de campeão guardado no aparelho e cartão "meu campeão" para os Stories.
(function(){
  var C=window.COPA, DB=window.COPA_DB||{}, CAPAS=window.CAPAS||{}, porId={};
  C.discos.forEach(function(d){porId[d.id]=d;});
  var $=function(id){return document.getElementById(id);};
  var e_=function(t){return String(t||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
  var agora=function(){ return window.COPA_AGORA?new Date(window.COPA_AGORA):new Date(); };
  var hoje=new Date(agora().getTime()-3*3600e3).toISOString().slice(0,10);
  var br=function(d){return d.split('-').reverse().join('/');};
  var nas=function(n){ return (/s$/i.test(n)?'nas ':'na ')+n; }; // nas Quartas, na Final
  var reduz=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var guarda=function(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
  var le=function(k,pad){ try{ var v=JSON.parse(localStorage.getItem(k)); return v==null?pad:v; }catch(e){ return pad; } };
  var vis; try{ vis=localStorage.getItem('awhuuu-visitante'); if(!vis){ vis=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now()); localStorage.setItem('awhuuu-visitante',vis);} }catch(e){ vis='anon-'+Date.now(); }
  var meus=le('awhuuu-copa-'+C.slug,{}), palpite=le('awhuuu-copa-palpite-'+C.slug,null);
  var H={'apikey':DB.chave,'Content-Type':'application/json'}; if(DB.chave && !/^sb_/.test(DB.chave)) H.Authorization='Bearer '+DB.chave;
  var placar={}, foco=null, modoTodos=false, escolhendo=false, recem=null, avancar=null;

  function capa(d,tam){ var u=d&&d.spotify&&CAPAS[d.spotify]; return u?'<img src="'+u+'" alt="Capa de '+e_(d.disco)+'" width="'+tam+'" height="'+tam+'" loading="lazy">':'<span class="sem-capa" aria-hidden="true"></span>'; }
  function spotifyUrl(d){ return d.spotify?'https://open.spotify.com/album/'+d.spotify:'https://open.spotify.com/search/'+encodeURIComponent(d.banda+' '+d.disco); }
  function ficha(d){ return d&&window.FICHAS?window.FICHAS[d.banda.toLowerCase()]:null; }
  function rodadaAtual(){ for(var r=0;r<C.rodadas.length;r++){ if(hoje>=C.rodadas[r].inicio && hoje<=C.rodadas[r].fim) return r; } return hoje<C.rodadas[0].inicio?-1:C.rodadas.length; }
  function votos(cid,id){ return (placar[cid]&&placar[cid][id])||0; }
  function chave(){
    var R=[], atual=rodadaAtual(), r0=[];
    for(var k=0;k<C.discos.length;k+=2) r0.push({id:'r0-'+(k/2),a:C.discos[k].id,b:C.discos[k+1].id});
    R.push(r0);
    for(var r=1;r<C.rodadas.length;r++){ var ant=R[r-1],cur=[]; for(var k2=0;k2<ant.length;k2+=2) cur.push({id:'r'+r+'-'+(k2/2),a:venc(ant[k2],r-1,atual),b:venc(ant[k2+1],r-1,atual)}); R.push(cur); }
    return R;
  }
  function venc(c,r,atual){ if(!c||!c.a||!c.b||r>=atual) return null; return votos(c.id,c.b)>votos(c.id,c.a)?c.b:c.a; }

  // ---------- quanto falta para a rodada fechar ----------
  function falta(fim){
    var ms=new Date(fim+'T23:59:59-03:00').getTime()-agora().getTime(); if(ms<=0) return '';
    var d=Math.floor(ms/864e5), h=Math.floor(ms%864e5/36e5), m=Math.floor(ms%36e5/6e4);
    return d?d+'d '+h+'h':(h?h+'h '+m+'min':m+'min');
  }

  // ---------- palpite de campeão ----------
  function situacaoPalpite(R,atual){
    if(!palpite||!porId[palpite.id]) return null;
    for(var r=0;r<R.length;r++){ for(var i=0;i<R[r].length;i++){ var c=R[r][i];
      if(c.a!==palpite.id&&c.b!==palpite.id) continue;
      var v=venc(c,r,atual); if(v&&v!==palpite.id) return {tipo:'fora',rodada:C.rodadas[r].nome};
    } }
    if(atual>=C.rodadas.length) return {tipo:'campeao'};
    return {tipo:'vivo'};
  }
  function vivos(R,atual){
    var r=Math.max(0,Math.min(atual,R.length-1)), l=[];
    R[r].forEach(function(c){ [c.a,c.b].forEach(function(id){ if(id&&l.indexOf(id)<0) l.push(id); }); });
    return l;
  }
  function desenhaPalpite(R,atual){
    var box=$('cp-palpite'); if(!box) return;
    var fechado=atual>=C.rodadas.length-1; // a partir da final não se crava mais
    var s=situacaoPalpite(R,atual), d=palpite&&porId[palpite.id];
    if(!d&&fechado){ box.hidden=true; return; }
    box.hidden=false;
    if(escolhendo&&!fechado){
      var l=vivos(R,atual);
      box.innerHTML='<div class="palpite-cab"><p class="rotulo">Seu palpite</p><h3>Quem leva a Copa?</h3><p class="miudo">Toque no disco que você acha que vai ser campeão. Quanto mais cedo você cravar, maior a moral se acertar.</p></div>'+
        '<div class="palpite-grade">'+l.map(function(id){ var x=porId[id]; return '<button type="button" class="palpite-op'+(palpite&&palpite.id===id?' escolhido':'')+'" data-id="'+id+'">'+capa(x,120)+'<span>'+e_(x.disco)+'</span><small>'+e_(x.banda)+'</small></button>'; }).join('')+'</div>'+
        '<p class="botoes"><button type="button" class="botao contorno" id="cp-palpite-cancela">Agora não</button></p>';
      box.querySelectorAll('.palpite-op').forEach(function(b){ b.onclick=function(){
        palpite={id:b.dataset.id,rodada:C.rodadas[Math.max(0,atual)].nome,quando:hoje}; guarda('awhuuu-copa-palpite-'+C.slug,palpite); escolhendo=false; desenha();
        var p=$('cp-palpite'); if(p&&p.scrollIntoView) p.scrollIntoView({behavior:reduz?'auto':'smooth',block:'center'});
      }; });
      $('cp-palpite-cancela').onclick=function(){ escolhendo=false; desenha(); };
      return;
    }
    if(!d){
      box.innerHTML='<div class="palpite-vazio"><div><p class="rotulo">Seu palpite</p><h3>Quem leva a Copa?</h3><p class="miudo">Crave o seu campeão antes da final e compartilhe. Se ele levar, você tem a prova.</p></div><button type="button" class="botao" id="cp-cravar">Cravar meu campeão</button></div>';
      $('cp-cravar').onclick=function(){ escolhendo=true; desenha(); };
      return;
    }
    var msg, classe='', rot='Seu campeão';
    if(s.tipo==='campeao'){ msg='Você cravou o campeão '+e_(nas(palpite.rodada))+'. Moral garantida.'; classe=' acertou'; rot='Você acertou'; }
    else if(s.tipo==='fora'){ msg='Caiu '+e_(nas(s.rodada))+'. Acontece com os melhores palpites.'; classe=' caiu'; }
    else msg='Ainda na disputa. Cravado '+e_(nas(palpite.rodada))+'.';
    box.innerHTML='<div class="palpite-meu'+classe+'"><a class="capa" href="'+spotifyUrl(d)+'" target="_blank" rel="noopener">'+capa(d,160)+'</a>'+
      '<div><p class="rotulo">'+rot+'</p><h3>'+e_(d.disco)+'</h3><p class="miudo">'+e_(d.banda)+', '+d.ano+'. '+msg+'</p>'+
      '<p class="botoes"><button type="button" class="botao" id="cp-cartao">'+(s.tipo==='campeao'?'Compartilhar que acertei':'Compartilhar meu campeão')+'</button>'+
      (!fechado&&s.tipo!=='fora'?' <button type="button" class="botao contorno" id="cp-trocar">Trocar</button>':'')+
      (!fechado&&s.tipo==='fora'?' <button type="button" class="botao contorno" id="cp-trocar">Cravar outro</button>':'')+'</p></div></div>';
    $('cp-cartao').onclick=function(){ cartao(d,s); };
    if($('cp-trocar')) $('cp-trocar').onclick=function(){ escolhendo=true; desenha(); };
  }
  function cartao(d,s){
    if(!window.cartaoAwhuuu) return;
    var url='https://awhuuu.com.br/jogos/copa-do-rock/'+C.slug+'/';
    window.cartaoAwhuuu({
      img:d.spotify&&CAPAS[d.spotify], arquivo:'meu-campeao-'+d.id+'.png', url:url,
      rotulo:(s&&s.tipo==='campeao'?'ACERTEI O CAMPEÃO':'MEU CAMPEÃO')+' · COPA DO ROCK',
      titulo:d.disco,
      linha:d.banda+', '+d.ano+'. '+(s&&s.tipo==='campeao'?'Cravei '+nas(palpite.rodada)+'.':'Cravado '+nas(palpite.rodada)+'. E o seu?'),
      texto:(s&&s.tipo==='campeao'?'Cravei o campeão da Copa do Rock do Awhuuu!: ':'Meu campeão na Copa do Rock do Awhuuu!: ')+d.disco+' ('+d.banda+'). E o seu?'
    });
  }

  // ---------- o palco: um confronto por vez ----------
  function lado(c,id,aberta,anima){
    var d=porId[id]; if(!d) return '<div class="lado vazio"><span class="sem-capa"></span><p class="a-definir">A definir</p></div>';
    var votou=meus[c.id], tot=votos(c.id,c.a)+votos(c.id,c.b), pct=tot?Math.round(votos(c.id,id)*100/tot):0, s=ficha(d);
    var lider=votou&&tot&&pct>50;
    return '<div class="lado'+(votou===id?' meu':'')+(votou&&votou!==id?' outro':'')+(lider?' lider':'')+'">'+
      '<a class="capa" href="'+spotifyUrl(d)+'" target="_blank" rel="noopener" title="Abrir no Spotify">'+capa(d,300)+'<span class="selo-spotify">Spotify</span>'+(votou===id?'<span class="selo-voto">Seu voto</span>':'')+'</a>'+
      '<div class="info"><strong>'+e_(d.disco)+'</strong><span>'+(s?'<a href="/bandas/'+s+'/">'+e_(d.banda)+'</a>':e_(d.banda))+', '+d.ano+'</span>'+
      (votou?'<span class="barra'+(anima?' anima':'')+'" style="--p:'+pct+'%"><b>'+pct+'%</b></span>':'')+'</div>'+
      '<div class="acoes">'+
        (aberta&&!votou?'<button type="button" class="botao votar" data-c="'+c.id+'" data-d="'+id+'">Votar</button>':'')+
        '<button type="button" class="botao contorno tocar" data-sp="'+e_(d.spotify||'')+'" data-u="'+spotifyUrl(d)+'">Ouvir</button>'+
        (s?'<a class="botao contorno" href="/bandas/'+s+'/">A banda</a>':'')+
      '</div></div>';
  }
  function duelo(c,aberta,classe){ var an=recem===c.id; return '<div class="duelo'+(classe||'')+'" data-c="'+c.id+'">'+lado(c,c.a,aberta,an)+'<span class="x" aria-hidden="true">×</span>'+lado(c,c.b,aberta,an)+'</div>'; }
  function proximoSemVoto(rod,depois){
    for(var k=1;k<=rod.length;k++){ var i=(depois+k)%rod.length; if(!meus[rod[i].id]&&rod[i].a&&rod[i].b) return i; }
    return -1;
  }
  function desenhaPalco(R,atual){
    var mostra=Math.max(0,Math.min(atual,R.length-1)), rod=R[mostra], aberta=atual===mostra, box=$('cp-atual');
    var topo=$('cp-topo'), modo=$('cp-modo');
    if(foco==null||foco>=rod.length){ var p=proximoSemVoto(rod,-1); foco=p<0?0:p; }
    var votados=rod.filter(function(c){return meus[c.id];}).length, todosVotados=aberta&&votados===rod.length;
    if(rod.length<2){ topo.hidden=true; modo.hidden=true; box.className='copa-atual'; box.innerHTML=duelo(rod[0],aberta,' grande-duelo'); return; }
    modo.hidden=false; modo.textContent=modoTodos?'Um confronto por vez':'Ver todos os confrontos';
    if(modoTodos){
      topo.hidden=true; box.className='copa-atual todos';
      box.innerHTML=rod.map(function(c){ return duelo(c,aberta,''); }).join('');
      return;
    }
    topo.hidden=false; box.className='copa-atual um';
    $('cp-pos').textContent=C.rodadas[mostra].nome+' · confronto '+(foco+1)+' de '+rod.length+(aberta?' · '+votados+' de '+rod.length+' votados':'');
    $('cp-pontos').innerHTML=rod.map(function(c,i){ return '<i class="'+(i===foco?'agora ':'')+(meus[c.id]?'feito':'')+'"></i>'; }).join('');
    var fimRodada=todosVotados&&recem&&rod.some(function(c){return c.id===recem;})?'<p class="palco-fim">Você votou nos '+rod.length+' confrontos d'+e_(nas(C.rodadas[mostra].nome).replace(/^n/,''))+'. '+(rodadaAtual()<C.rodadas.length-1?'A próxima rodada abre em '+br(C.rodadas[Math.min(mostra+1,C.rodadas.length-1)].inicio)+'.':'Agora é esperar o resultado.')+'</p>':'';
    box.innerHTML=duelo(rod[foco],aberta,' grande-duelo'+(reduz?'':' entra'))+fimRodada;
  }
  function vaiPara(i,R){ R=R||chave(); var rod=R[Math.max(0,Math.min(rodadaAtual(),R.length-1))]; foco=(i+rod.length)%rod.length; recem=null; desenha(); }
  $('cp-ant').onclick=function(){ vaiPara(foco-1); };
  $('cp-prox').onclick=function(){ vaiPara(foco+1); };
  $('cp-modo').onclick=function(){ modoTodos=!modoTodos; recem=null; desenha(); };
  (function(){ var x0=null, el=$('cp-atual');
    el.addEventListener('touchstart',function(ev){ if(!modoTodos) x0=ev.touches[0].clientX; },{passive:true});
    el.addEventListener('touchend',function(ev){ if(x0==null) return; var dx=ev.changedTouches[0].clientX-x0; x0=null; if(Math.abs(dx)>60) vaiPara(foco+(dx<0?1:-1)); },{passive:true});
    $('cp-palco').addEventListener('keydown',function(ev){ if(modoTodos) return; if(ev.key==='ArrowRight') vaiPara(foco+1); if(ev.key==='ArrowLeft') vaiPara(foco-1); });
  })();

  // ---------- a chave em árvore ----------
  function jogoChave(c,r,atual,classe){
    var v=venc(c,r,atual), aberta=r===atual;
    return '<div class="jogo-chave'+(aberta?' aberto':'')+(classe||'')+'" data-c="'+c.id+'">'+[c.a,c.b].map(function(id){ var d=porId[id];
      return '<p class="'+(v&&v===id?'venceu':(v?'perdeu':''))+(meus[c.id]&&meus[c.id]===id?' meu':'')+(palpite&&palpite.id===id?' palpite':'')+'">'+(d?capa(d,40)+'<span>'+e_(d.disco)+'</span>':'<span class="sem-capa"></span><span class="a-definir">a definir</span>')+(r<atual&&d?'<small>'+votos(c.id,id)+'</small>':'')+'</p>'; }).join('')+'</div>';
  }
  function coluna(R,r,atual,lista,lado){
    var pares=[]; for(var i=0;i<lista.length;i+=2) pares.push(lista.slice(i,i+2));
    return '<div class="coluna c'+r+' '+lado+(r===atual?' atual':'')+'" style="--i:'+r+'"><h3>'+e_(C.rodadas[r].nome)+'</h3><div class="col-jogos">'+
      pares.map(function(p){ return '<div class="par'+(p.length<2?' so':'')+'">'+p.map(function(c){ return jogoChave(c,r,atual); }).join('')+'</div>'; }).join('')+'</div></div>';
  }
  function chaveDesenha(R,atual){
    var el=$('cp-chave'), n=R.length, largo=window.innerWidth>=1000&&n>=3, html='';
    if(largo){
      var esq=[], dir=[];
      for(var r=0;r<n-1;r++){ var h=R[r].length/2; esq.push(coluna(R,r,atual,R[r].slice(0,h),'esq')); dir.unshift(coluna(R,r,atual,R[r].slice(h),'dir')); }
      var f=R[n-1][0], camp=venc(f,n-1,atual), dc=porId[camp];
      var trofeu='<div class="trofeu'+(dc?' tem':'')+'">'+(dc?capa(dc,120)+'<strong>'+e_(dc.disco)+'</strong><small>Campeão</small>':'<span class="taca" aria-hidden="true">🏆</span><small>Campeão em '+br(C.rodadas[n-1].fim)+'</small>')+'</div>';
      html=esq.join('')+'<div class="coluna final'+(n-1===atual?' atual':'')+'" style="--i:'+(n-1)+'"><h3>'+e_(C.rodadas[n-1].nome)+'</h3><div class="col-jogos">'+trofeu+jogoChave(f,n-1,atual,' jogo-final')+'</div></div>'+dir.join('');
      el.className='copa-chave arvore espelho';
    } else {
      for(var r2=0;r2<n;r2++) html+=coluna(R,r2,atual,R[r2],'esq');
      el.className='copa-chave arvore linear';
    }
    el.innerHTML=html;
  }
  var largura=window.innerWidth;
  window.addEventListener('resize',function(){ if((largura>=1000)!==(window.innerWidth>=1000)){ largura=window.innerWidth; chaveDesenha(chave(),rodadaAtual()); } });

  // ---------- tudo junto ----------
  function desenha(){
    var R=chave(), atual=rodadaAtual(), st=$('cp-status'), box=$('cp-atual');
    if(atual<0) st.innerHTML='A votação começa em '+br(C.rodadas[0].inicio)+'. Enquanto isso, ouça os discos da primeira rodada e crave o seu campeão.';
    else if(atual>=C.rodadas.length){
      var fin=R[R.length-1][0], camp=venc(fin,R.length-1,C.rodadas.length), d=porId[camp];
      st.textContent='A Copa acabou.';
      var sc=ficha(d);
      $('cp-topo').hidden=true; $('cp-modo').hidden=true; box.className='copa-atual';
      box.innerHTML=d?'<div class="campeao"><a class="capa" href="'+spotifyUrl(d)+'" target="_blank" rel="noopener">'+capa(d,600)+'</a><div><p class="rotulo">Campeão</p><h2 class="grande">'+e_(d.disco)+'</h2><p>'+e_(d.banda)+', '+d.ano+'</p><p class="miudo">A história desse disco vira matéria no Awhuuu! — e é pela matéria que ele chega à sua prateleira.</p><p class="botoes">'+(sc?'<a class="botao" href="/bandas/'+sc+'/">Ver a página da banda</a> ':'')+'<a class="botao contorno" href="'+spotifyUrl(d)+'" target="_blank" rel="noopener">Ouvir no Spotify</a></p></div></div>':'';
      ligar(); desenhaPalpite(R,atual); chaveDesenha(R,atual); return;
    } else { var fz=falta(C.rodadas[atual].fim); st.innerHTML='<b>'+e_(C.rodadas[atual].nome)+'</b>: vote até '+br(C.rodadas[atual].fim)+(fz?' <span class="falta">fecha em '+fz+'</span>':''); }
    desenhaPalco(R,atual); ligar(); desenhaPalpite(R,atual); chaveDesenha(R,atual);
  }
  function ligar(){
    document.querySelectorAll('#cp-atual .votar').forEach(function(b){ b.onclick=function(){ vota(b.dataset.c,b.dataset.d); }; });
    document.querySelectorAll('#cp-atual .tocar').forEach(function(b){ b.onclick=function(){ toca(b.dataset.sp,b.dataset.u); }; });
  }
  function toca(sp,u){
    if(!sp){ window.open(u,'_blank','noopener'); return; }
    var p=$('cp-player');
    $('cp-iframe').innerHTML='<iframe title="Player do Spotify" src="https://open.spotify.com/embed/album/'+sp+'?utm_source=generator&theme=0" width="100%" height="152" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>';
    p.hidden=false;
  }
  $('cp-fechar').onclick=function(){ $('cp-player').hidden=true; $('cp-iframe').innerHTML=''; };
  function mostraCaptura(){ var cap=$('copa-captura'); if(cap) cap.hidden=false; }
  function vota(cid,id){
    meus[cid]=id; guarda('awhuuu-copa-'+C.slug,meus);
    placar[cid]=placar[cid]||{}; placar[cid][id]=(placar[cid][id]||0)+1; recem=cid; desenha(); mostraCaptura();
    // depois de ver o placar, passa sozinho para o próximo confronto sem voto
    clearTimeout(avancar);
    if(!modoTodos){ avancar=setTimeout(function(){ var R=chave(), rod=R[Math.max(0,Math.min(rodadaAtual(),R.length-1))], p=proximoSemVoto(rod,foco); if(p>=0&&recem===cid){ foco=p; recem=null; desenha(); } },reduz?2600:1800); }
    if(DB.url&&!window.COPA_PREVIA) fetch(DB.url.replace(/\/$/,'')+'/rest/v1/votos_copa',{method:'POST',headers:Object.assign({'Prefer':'return=minimal'},H),body:JSON.stringify({copa:C.slug,confronto:cid,escolha:id,visitante:vis})}).then(carrega);
  }
  function carrega(){
    if(!DB.url) return Promise.resolve(desenha());
    return fetch(DB.url.replace(/\/$/,'')+'/rest/v1/rpc/placar_copa',{method:'POST',headers:H,body:JSON.stringify({p_copa:C.slug})})
      .then(function(r){return r.json();}).then(function(l){ placar={}; (l||[]).forEach(function(x){ (placar[x.confronto]=placar[x.confronto]||{})[x.escolha]=+x.votos; }); desenha(); })
      .catch(function(){ desenha(); });
  }
  if(Object.keys(meus).length) mostraCaptura();
  setInterval(function(){ var st=$('cp-status'), a=rodadaAtual(); if(a>=0&&a<C.rodadas.length){ var f=st&&st.querySelector('.falta'), fz=falta(C.rodadas[a].fim); if(f&&fz) f.textContent='fecha em '+fz; } },60000);
  carrega();
})();
