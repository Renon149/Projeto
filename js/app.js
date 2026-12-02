/* ============ ESTADO E UTILITÁRIOS ============ */
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const brl=n=>Number(n).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const ls={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let favs=ls.get("ga_favs",[]),alertas=ls.get("ga_alertas",{});
const SECOES={
  lancamentos:{t:"Lançamentos",d:"Os produtos mais novos, lançados nas últimas semanas."},
  maisvendidos:{t:"Mais vendidos",d:"Os produtos que mais saem, com a comparação entre as lojas."}
};
const S={q:"",secao:"",categoria:"",marca:"",loja:"",min:"",max:"",frete:false,ordem:"padrao",pagina:1,itens:[],total:0,facetas:null,loading:false,erro:false};
const ativo=()=>!!(S.q||S.categoria||S.marca||S.loja||S.min||S.max||S.frete);
const view=$("#view"),cache={};let req=0,tm,tt;
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("on"),2200)}
const ha=iso=>{const h=Math.max(1,Math.round((Date.now()-new Date(iso))/36e5));return h<24?`há ${h} h`:`há ${Math.round(h/24)} d`};
const semFoto=p=>`<span class="sf">${esc(p.marca)}<small>foto em breve</small></span>`;
const visual=p=>p.imagem?`<img src="${esc(p.imagem)}" alt="${esc(p.nome)}" loading="lazy" data-f="${esc(semFoto(p))}" onerror="this.outerHTML=this.dataset.f">`:semFoto(p);
const nFav=()=>$("#nf").textContent=favs.length;
function toggleFav(id){favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];ls.set("ga_favs",favs);nFav();return favs.includes(id)}
const heart=id=>`<button class="hrt" data-fav="${id}" aria-pressed="${favs.includes(id)}" aria-label="Favoritar">${favs.includes(id)?"♥":"♡"}</button>`;
const selos=p=>{const d=desc(p);return (novo(p)||d>=10)?`<div class="bx">${novo(p)?"<span>Novo</span>":""}${d>=10?`<span class="off">−${d}%</span>`:""}</div>`:""};
const cardHtml=p=>`<article class="card">${heart(p.id)}
  <a class="lk" href="#produto-${p.id}"><div class="tile">${visual(p)}${selos(p)}<span class="nl">${p.ofertas.length} lojas</span></div>
  <div class="cb"><span class="pr">${brl(min(p))}</span><span class="nm">${esc(p.nome)}</span>
  <span class="mt">${esc(p.marca)} · ${esc(p.categoria)}</span><span class="sv">Economize até ${brl(max(p)-min(p))}</span></div></a></article>`;

/* ============ NAVEGAÇÃO ============ */
function nav(){
  const c=S.facetas?S.facetas.categorias:[];
  const cur=k=>`aria-current="${S.secao===k&&!S.categoria}"`;
  $("#nav").innerHTML=`<a href="#lancamentos" ${cur("lancamentos")}>Lançamentos</a><a href="#maisvendidos" ${cur("maisvendidos")}>Mais vendidos</a>`
   +c.map(x=>`<button data-cat="${esc(x)}" aria-pressed="${S.categoria===x}">${esc(x)}</button>`).join("");
}

/* ============ LISTAGEM (INÍCIO E SEÇÕES) ============ */
const params=()=>({q:S.q,secao:S.secao,categoria:S.categoria,marca:S.marca,loja:S.loja,min:S.min,max:S.max,frete:S.frete,ordem:S.ordem,pagina:S.pagina,limite:CONFIG.TAM});
async function carregar(reset=true){
  const my=++req;
  if(reset){S.pagina=1;S.itens=[]}
  S.loading=true;S.erro=false;pintar();
  try{const r=await api.listar(params());if(my!==req)return;S.itens=S.itens.concat(r.itens);S.total=r.total;if(r.facetas)S.facetas=r.facetas}
  catch(e){if(my!==req)return;S.erro=true}
  S.loading=false;pintar();
}
const opts=(l,v,t)=>`<option value="">${t}</option>`+(l||[]).map(x=>`<option ${x===v?"selected":""}>${esc(x)}</option>`).join("");
async function trilho(s){
  const el=$("#rail-"+s);if(!el)return;
  try{const r=await(cache[s]||(cache[s]=api.listar({secao:s,pagina:1,limite:10,ordem:"padrao"})));
    if(!r.itens.length){el.closest("section").remove();return}
    el.innerHTML=r.itens.map(cardHtml).join("")}
  catch{delete cache[s];el.innerHTML='<div class="msg">Não foi possível carregar esta seção.</div>'}
}
function home(){
  const sec=S.secao,inicio=!sec&&!ativo();
  $("#hero").style.display=inicio?"":"none";
  const T=SECOES[sec];
  view.innerHTML=
   (sec?`<div class="ph" style="margin:0 -24px;padding-left:24px;padding-right:24px"><h1>${esc(T.t)}</h1><p>${esc(T.d)}</p></div>`:"")
   +(inicio?`<div class="cats">${["Roupas","Calçados","Acessórios","Eletrônicos"].map(c=>`<button data-cat="${c}"><span class="cond">${c}</span><span aria-hidden="true">→</span></button>`).join("")}</div>`
    +["lancamentos","maisvendidos"].map(k=>`<section class="sec"><div class="sh"><h2>${SECOES[k].t}</h2><div class="rb"><button data-rail="${k}" data-dir="-1" aria-label="Anterior">←</button><button data-rail="${k}" data-dir="1" aria-label="Próximo">→</button></div></div><div class="rail" id="rail-${k}"><div class="skel" style="flex:0 0 250px"></div><div class="skel" style="flex:0 0 250px"></div><div class="skel" style="flex:0 0 250px"></div></div><div style="margin-top:10px"><a href="#${k}" style="font-weight:700">Ver tudo em ${SECOES[k].t} →</a></div></section>`).join(""):"")
   +`<section class="sec" id="lista"><div class="sh"><div><h2>${sec?"Produtos":ativo()?"Resultados":"Todos os produtos"}</h2><p class="cnt" id="cnt" aria-live="polite"></p></div></div>
    <div class="fb" role="group" aria-label="Filtros">
      <label>Marca<select id="f-marca" data-f="marca"></select></label>
      <label>Loja<select id="f-loja" data-f="loja"></select></label>
      <label>Preço mín.<input type="number" min="0" data-f="min" value="${esc(S.min)}" placeholder="R$ 0"></label>
      <label>Preço máx.<input type="number" min="0" data-f="max" value="${esc(S.max)}" placeholder="R$ 999"></label>
      <label>Ordenar<select data-f="ordem"><option value="padrao">Relevância</option><option value="menor">Menor preço</option><option value="economia">Maior economia</option><option value="nome">Nome (A–Z)</option></select></label>
      <label class="ck"><input type="checkbox" data-f="frete" ${S.frete?"checked":""}>Com frete grátis</label>
      <button class="btn o" data-clear>Limpar</button>
    </div><div id="res"></div></section>`;
  view.querySelector('[data-f="ordem"]').value=S.ordem;
  if(inicio)["lancamentos","maisvendidos"].forEach(trilho);
  carregar(true);
}
function pintar(){
  nav();
  const res=$("#res");if(!res)return;
  if(S.facetas){$("#f-marca").innerHTML=opts(S.facetas.marcas,S.marca,"Todas");$("#f-loja").innerHTML=opts(S.facetas.lojas,S.loja,"Todas")}
  $("#cnt").textContent=S.loading&&!S.itens.length?"Carregando…":S.erro?"":`${S.total} ${S.total===1?"produto":"produtos"}`;
  if(S.loading&&!S.itens.length){res.innerHTML='<div class="grid">'+'<div class="skel"></div>'.repeat(8)+"</div>";return}
  if(S.erro){res.innerHTML='<div class="msg"><span>Não foi possível carregar os produtos. Verifique sua conexão.</span><button class="btn" data-retry>Tentar de novo</button></div>';return}
  if(!S.itens.length){res.innerHTML='<div class="msg"><span>Nenhum produto encontrado com esses filtros.</span><button class="btn" data-clear>Limpar filtros</button></div>';return}
  res.innerHTML='<div class="grid">'+S.itens.map(cardHtml).join("")+"</div>"+(S.itens.length<S.total?`<div class="more"><button class="btn o" data-more>${S.loading?"Carregando…":"Ver mais produtos"}</button></div>`:"");
}

/* ============ PRODUTO ============ */
function grafico(h){
  const v=h.map(x=>x.preco),lo=Math.min(...v),hi=Math.max(...v),n=v.length;
  const x=i=>12+i*(376/(n-1||1)),y=p=>14+(hi-p)/(hi-lo||1)*72;
  const d=v.map((p,i)=>(i?"L":"M")+x(i).toFixed(1)+" "+y(p).toFixed(1)).join(" ");
  return `<svg viewBox="0 0 400 100" role="img" aria-label="Histórico de preço, menor ${brl(lo)}, maior ${brl(hi)}"><path d="${d}" fill="none" stroke="var(--text)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="${x(n-1)}" cy="${y(v[n-1])}" r="5" fill="var(--hot)"/></svg>`;
}
function alertaHtml(p){
  const a=alertas[p.id],atual=min(p);
  return `<div class="al"><h4>Alerta de preço</h4>`+(a
    ?`<p style="margin:0 0 10px">${atual<=a?`<span class="hit">Preço atingido!</span> Está em ${brl(atual)}, abaixo da sua meta de ${brl(a)}.`:`Avisaremos quando ficar abaixo de <b>${brl(a)}</b>. Hoje: ${brl(atual)}.`}</p><button class="btn o" data-aldel="${p.id}">Remover alerta</button>`
    :`<div class="r"><input type="number" min="1" step="0.01" id="al-v" placeholder="Meta em R$" aria-label="Preço desejado"><button class="btn" data-alset="${p.id}">Criar alerta</button></div>`)+`</div>`;
}
async function detalhe(id){
  $("#hero").style.display="none";
  view.innerHTML='<div class="msg">Carregando produto…</div>';
  let p;
  try{p=await api.obter(id)}catch{view.innerHTML='<div class="msg"><span>Produto não encontrado.</span><a class="btn" href="#inicio">Voltar ao início</a></div>';return}
  if(location.hash!=="#produto-"+id)return;
  const o=ofs(p),h=p.historico||[],menor30=h.length?Math.min(...h.map(x=>x.preco)):null,d=desc(p);
  document.title=p.nome+" – Garimpa Aí";
  view.innerHTML=`
  <div class="crumb"><a href="#inicio">Início</a> / <a href="#inicio" data-cat-link="${esc(p.categoria)}">${esc(p.categoria)}</a> / <span>${esc(p.nome)}</span></div>
  <div class="det">
    <div class="tile">${visual(p)}${selos(p)}${heart(p.id)}</div>
    <div>
      <span class="mt">${esc(p.marca)} · ${esc(p.categoria)}</span>
      <h2>${esc(p.nome)}</h2>
      <div class="big">${brl(tot(o[0]))}${d>=10?`<span class="off">−${d}% vs. 30 dias</span>`:""}</div>
      <div class="sv" style="margin-top:8px">Economize ${brl(tot(o.at(-1))-tot(o[0]))} escolhendo a loja certa</div>
      ${h.length>1?`<div class="hist"><h4>Preço nos últimos ${h.length} dias</h4>${grafico(h)}<div class="ax"><span>Menor: ${brl(menor30)}</span><span>${tot(o[0])<=menor30?"Está no menor preço do período":"Hoje: "+brl(tot(o[0]))}</span></div></div>`:""}
      ${alertaHtml(p)}
      <ul class="ol">${o.map((x,i)=>`
        <li class="of ${i?"":"best"}">
          <div><span class="st">${esc(x.loja)}</span>${i?"":'<span class="tg">Melhor preço</span>'}
            <div class="mt">Produto ${brl(x.preco)} · Frete ${x.frete?brl(x.frete):"grátis"}${x.atualizadoEm?" · atualizado "+ha(x.atualizadoEm):""}</div></div>
          <div class="tt">${brl(tot(x))}</div>
          <a class="btn" href="${esc(x.url||"#")}" target="_blank" rel="noopener noreferrer sponsored" data-go="${p.id}" data-loja="${esc(x.loja)}">Ir para a loja <span aria-hidden="true">→</span></a>
        </li>`).join("")}</ul>
    </div>
  </div>`;
  window.scrollTo({top:0});
}

/* ============ FAVORITOS ============ */
async function favoritos(){
  $("#hero").style.display="none";
  view.innerHTML='<section class="sec"><div class="sh"><h2>Favoritos</h2></div><div id="fav"><div class="msg">Carregando…</div></div></section>';
  if(!favs.length){$("#fav").innerHTML='<div class="msg"><span>Você ainda não favoritou nenhum produto. Toque no ♡ de um produto para salvá-lo aqui.</span><a class="btn" href="#inicio">Ver produtos</a></div>';return}
  try{const r=await api.listar({ids:favs,pagina:1,limite:50,ordem:"menor"});$("#fav").innerHTML=r.itens.length?'<div class="grid">'+r.itens.map(cardHtml).join("")+"</div>":'<div class="msg">Nenhum favorito disponível.</div>'}
  catch{$("#fav").innerHTML='<div class="msg"><span>Não foi possível carregar os favoritos.</span><button class="btn" data-favretry>Tentar de novo</button></div>'}
}

/* ============ ROTAS E EVENTOS ============ */
function rota(){
  const h=location.hash.slice(1);
  document.title="Garimpa Aí – Comparador de preços";
  if(h.startsWith("produto-"))detalhe(+h.slice(8));
  else if(h==="favoritos")favoritos();
  else{S.secao=SECOES[h]?h:"";home()}
}
addEventListener("hashchange",rota);
function irInicio(){if(location.hash==="#inicio"||!location.hash)home();else location.hash="inicio"}
$("#q").addEventListener("input",e=>{clearTimeout(tm);tm=setTimeout(()=>{S.q=e.target.value.trim();irInicio()},300)});
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-fav],[data-cat],[data-cat-link],[data-more],[data-retry],[data-clear],[data-alset],[data-aldel],[data-go],[data-favretry],[data-rail]");
  if(!t)return;
  if(t.dataset.fav){const on=toggleFav(+t.dataset.fav);document.querySelectorAll(`[data-fav="${t.dataset.fav}"]`).forEach(b=>{b.setAttribute("aria-pressed",on);b.textContent=on?"♥":"♡"});toast(on?"Adicionado aos favoritos":"Removido dos favoritos");if(location.hash==="#favoritos"&&!on)favoritos()}
  else if(t.dataset.cat!==undefined){S.categoria=t.dataset.cat;S.secao="";irInicio()}
  else if(t.dataset.catLink!==undefined){S.categoria=t.dataset.catLink}
  else if(t.dataset.rail){const r=$("#rail-"+t.dataset.rail);r.scrollBy({left:+t.dataset.dir*r.clientWidth*.8,behavior:"smooth"})}
  else if("more" in t.dataset){S.pagina++;carregar(false)}
  else if("retry" in t.dataset)carregar(true);
  else if("favretry" in t.dataset)favoritos();
  else if("clear" in t.dataset){Object.assign(S,{q:"",categoria:"",marca:"",loja:"",min:"",max:"",frete:false,ordem:"padrao"});$("#q").value="";rota()}
  else if(t.dataset.alset){const v=parseFloat($("#al-v").value);if(!(v>0)){toast("Informe um valor válido");return}alertas[t.dataset.alset]=v;ls.set("ga_alertas",alertas);api.obter(+t.dataset.alset).then(p=>{$(".al").outerHTML=alertaHtml(p)});toast("Alerta criado (salvo neste navegador)")}
  else if(t.dataset.aldel){delete alertas[t.dataset.aldel];ls.set("ga_alertas",alertas);api.obter(+t.dataset.aldel).then(p=>{$(".al").outerHTML=alertaHtml(p)});toast("Alerta removido")}
  else if(t.dataset.go){api.clique(+t.dataset.go,t.dataset.loja)}
});
document.addEventListener("change",e=>{
  const f=e.target.dataset.f;if(!f)return;
  S[f]=e.target.type==="checkbox"?e.target.checked:e.target.value;
  S.pagina=1;home();
});
nFav();rota();
