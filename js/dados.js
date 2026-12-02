/* ============ DADOS DE EXEMPLO ============ */
const SITE={Netshoes:"https://www.netshoes.com.br",Centauro:"https://www.centauro.com.br",Dafiti:"https://www.dafiti.com.br","Mercado Livre":"https://www.mercadolivre.com.br",Amazon:"https://www.amazon.com.br",Magalu:"https://www.magazineluiza.com.br",Kabum:"https://www.kabum.com.br","Nike Store":"https://www.nike.com.br","Puma":"https://br.puma.com"};
/* [id,nome,marca,categoria,emoji,ofertas,dias desde o lançamento,vendas,fator de pico de preço] */
const SEED=[
[1,"Casaco Adidas Essentials Fleece","Adidas","Roupas","🧥",[["Netshoes",259.9,0],["Centauro",249.9,19.9],["Dafiti",274.9,0],["Mercado Livre",239,24.5]],200,540,1.3],
[2,"Tênis Nike Revolution 7","Nike","Calçados","👟",[["Netshoes",299.9,0],["Centauro",289.9,0],["Nike Store",349.9,0]],20,900,1],
[3,"Mochila Adidas Classic 3S","Adidas","Acessórios","🎒",[["Dafiti",159.9,14.9],["Netshoes",149.9,0],["Amazon",144,18]],400,300,1.25],
[4,"Fone Bluetooth JBL Tune 520BT","JBL","Eletrônicos","🎧",[["Amazon",229,0],["Magalu",249.9,0],["Kabum",219.9,22]],300,1200,1.35],
[5,"Camiseta Puma Essentials","Puma","Roupas","👕",[["Centauro",79.9,12.9],["Netshoes",84.9,0],["Dafiti",89.9,0]],90,800,1],
[6,"Garrafa Térmica Stanley 710 ml","Stanley","Acessórios","🥤",[["Amazon",219,0],["Mercado Livre",199.9,29],["Magalu",229.9,0]],250,650,1.2],
[7,"Jaqueta Corta-vento Nike","Nike","Roupas","🧥",[["Centauro",319.9,0],["Netshoes",329.9,0],["Dafiti",349,15]],15,210,1],
[8,"Smartwatch Xiaomi Band 9","Xiaomi","Eletrônicos","⌚",[["Kabum",299,0],["Amazon",279.9,16],["Magalu",309.9,0]],60,980,1.3],
[9,"Tênis Adidas Duramo SL 2","Adidas","Calçados","👟",[["Centauro",229.9,0],["Netshoes",239.9,0],["Dafiti",249.9,0],["Mercado Livre",219,19]],120,1500,1],
[10,"Boné Nike Club","Nike","Acessórios","🧢",[["Netshoes",99.9,0],["Nike Store",109.9,0],["Dafiti",94.9,12]],500,400,1],
[11,"Calça Moletom Adidas 3 Listras","Adidas","Roupas","👖",[["Centauro",199.9,0],["Netshoes",209.9,0],["Amazon",189.9,17]],35,350,1],
[12,"Caixa de Som JBL Go 4","JBL","Eletrônicos","🔊",[["Amazon",279,0],["Magalu",299.9,0],["Kabum",269.9,18]],30,700,1.25],
[13,"Tênis Puma Suede Classic","Puma","Calçados","👟",[["Netshoes",399.9,0],["Centauro",379.9,0],["Dafiti",389.9,0],["Puma",369,0]],700,1100,1.35],
[14,"Moletom Puma Big Logo","Puma","Roupas","🧥",[["Puma",249.9,0],["Netshoes",259.9,0],["Centauro",245,14.9]],12,150,1],
[15,"Mochila Puma Phase","Puma","Acessórios","🎒",[["Netshoes",119.9,0],["Amazon",109,15],["Puma",129.9,0]],25,260,1.3],
[16,"Tênis Puma Carina 2.0","Puma","Calçados","👟",[["Puma",349.9,0],["Dafiti",359.9,0],["Centauro",339.9,19.9]],10,90,1],
[17,"Fone Bluetooth JBL Wave Beam","JBL","Eletrônicos","🎧",[["Amazon",259,0],["Magalu",279.9,0],["Kabum",249.9,19.9]],40,620,1.25],
[18,"Smartwatch Amazfit Bip 5","Amazfit","Eletrônicos","⌚",[["Kabum",449,0],["Amazon",429.9,0],["Magalu",469.9,0],["Mercado Livre",419,24]],220,430,1.3],
[19,"Carregador Portátil Xiaomi 10000 mAh","Xiaomi","Eletrônicos","🔌",[["Amazon",119,0],["Mercado Livre",99.9,18],["Kabum",109.9,0]],14,880,1],
[20,"Mouse Gamer Logitech G203","Logitech","Eletrônicos","🖱️",[["Kabum",129.9,0],["Amazon",119,0],["Magalu",139.9,0]],600,1400,1.2],
[21,"Mochila Nike Brasília 9.5","Nike","Acessórios","🎒",[["Netshoes",189.9,0],["Centauro",179.9,0],["Nike Store",199.9,0]],50,520,1],
[22,"Bolsa Esportiva Adidas Duffel","Adidas","Acessórios","👜",[["Centauro",169.9,0],["Netshoes",179.9,0],["Dafiti",189,14.9]],18,240,1],
[23,"Meia Puma Pack 3 Pares","Puma","Acessórios","🧦",[["Centauro",59.9,12.9],["Netshoes",64.9,0],["Puma",69.9,0]],100,1300,1.3],
[24,"Tênis Asics Gel-Pulse 15","Asics","Calçados","👟",[["Centauro",499.9,0],["Netshoes",519.9,0],["Dafiti",529.9,0],["Mercado Livre",479,25]],150,380,1.35],
[25,"Chinelo Slide Nike Victori One","Nike","Calçados","🩴",[["Netshoes",119.9,0],["Centauro",109.9,14.9],["Nike Store",129.9,0]],28,760,1],
[26,"Tênis Adidas Samba OG","Adidas","Calçados","👟",[["Centauro",599.9,0],["Netshoes",619.9,0],["Dafiti",629.9,0]],8,1250,1],
[27,"Bermuda Nike Dri-FIT","Nike","Roupas","🩳",[["Centauro",129.9,0],["Netshoes",139.9,0],["Dafiti",134.9,12]],22,450,1],
[28,"Camiseta Adidas Run It","Adidas","Roupas","👕",[["Netshoes",99.9,0],["Centauro",94.9,12.9],["Dafiti",109.9,0]],260,710,1.25],
[29,"Jaqueta Puma Corta-vento Essentials","Puma","Roupas","🧥",[["Puma",279.9,0],["Netshoes",289.9,0],["Centauro",269,19.9]],33,190,1],
[30,"Legging Puma Fit Training","Puma","Roupas","👖",[["Centauro",139.9,0],["Netshoes",149.9,0],["Puma",159.9,0]],300,560,1.3]
];
const DB=SEED.map(([id,nome,marca,categoria,emoji,of,dias,vendas,pico])=>{
  let s=id*7919;const base=Math.min(...of.map(o=>o[1]+o[2]));
  const historico=Array.from({length:30},(_,i)=>{s=(s*9301+49297)%233280;let v=base*(1+(s/233280-.3)*.1);if(i<26)v*=pico;
    return{data:new Date(Date.now()-(29-i)*864e5).toISOString().slice(0,10),preco:i===29?base:+v.toFixed(2)}});
  return{id,nome,marca,categoria,emoji,vendas,historico,imagem:`imagens/${String(id).padStart(2,"0")}.webp`,lancamento:new Date(Date.now()-dias*864e5).toISOString().slice(0,10),
    ofertas:of.map(([loja,preco,frete],k)=>({loja,preco,frete,url:SITE[loja],atualizadoEm:new Date(Date.now()-(k+1)*36e5*3).toISOString()}))};
});

