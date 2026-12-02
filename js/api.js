/* ============ CAMADA DE DADOS ============ */
const api={
  async listar(p){
    if(CONFIG.API_URL){const r=await fetch(CONFIG.API_URL+"/api/produtos?"+qs({...p,ids:(p.ids||[]).join(",")}));if(!r.ok)throw new Error(r.status);return r.json()}
    await wait(250);
    let r=DB.filter(x=>(!p.ids||p.ids.includes(x.id))&&(!p.secao||(p.secao==="lancamentos"?novo(x):true))&&(!p.q||norm(x.nome+" "+x.marca).includes(norm(p.q)))&&(!p.categoria||x.categoria===p.categoria)&&(!p.marca||x.marca===p.marca)&&(!p.loja||x.ofertas.some(o=>o.loja===p.loja))&&(!p.min||min(x)>=p.min)&&(!p.max||min(x)<=p.max)&&(!p.frete||x.ofertas.some(o=>!o.frete)));
    const o=!p.ordem||p.ordem==="padrao"?({lancamentos:"novo",maisvendidos:"vendas"}[p.secao]||"menor"):p.ordem;
    const cmp={nome:(a,b)=>a.nome.localeCompare(b.nome),economia:(a,b)=>(max(b)-min(b))-(max(a)-min(a)),novo:(a,b)=>dias(a)-dias(b),vendas:(a,b)=>b.vendas-a.vendas,menor:(a,b)=>min(a)-min(b)}[o];
    r.sort(cmp);
    const u=l=>[...new Set(l)].sort();
    return{itens:r.slice((p.pagina-1)*p.limite,p.pagina*p.limite),total:r.length,facetas:{categorias:u(DB.map(x=>x.categoria)),marcas:u(DB.map(x=>x.marca)),lojas:u(DB.flatMap(x=>x.ofertas.map(o=>o.loja)))}};
  },
  async obter(id){
    if(CONFIG.API_URL){const r=await fetch(CONFIG.API_URL+"/api/produtos/"+id);if(!r.ok)throw new Error(r.status);return r.json()}
    await wait(200);const p=DB.find(x=>x.id===id);if(!p)throw new Error("404");return p;
  },
  clique(produtoId,loja){
    if(!CONFIG.API_URL)return;
    fetch(CONFIG.API_URL+"/api/cliques",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({produtoId,loja}),keepalive:true}).catch(()=>{});
  }
};

