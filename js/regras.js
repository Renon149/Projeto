/* ============ REGRAS DE NEGÓCIO ============ */
const tot=o=>o.preco+o.frete;
const ofs=p=>[...p.ofertas].sort((a,b)=>tot(a)-tot(b));
const min=p=>tot(ofs(p)[0]),max=p=>tot(ofs(p).at(-1));
const dias=p=>p.lancamento?(Date.now()-new Date(p.lancamento))/864e5:9999;
const novo=p=>dias(p)<=45;
const desc=p=>{const h=p.historico||[];if(h.length<2)return 0;return Math.max(0,Math.round((1-min(p)/Math.max(...h.map(x=>x.preco)))*100))};
const norm=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const qs=o=>new URLSearchParams(Object.entries(o).filter(([,v])=>v!==""&&v!=null&&v!==false)).toString();

