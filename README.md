# Garimpa Aí – Comparador de preços

Projeto final de faculdade: um site que compara o preço do mesmo produto em várias lojas e destaca a melhor oferta (preço do produto + frete).

## Como abrir

1. Abra a pasta no VS Code.
2. Clique com o botão direito em `index.html` e escolha **Open with Live Server** (extensão Live Server), ou simplesmente dê dois cliques no arquivo para abrir no navegador.

Não há nada para instalar. É HTML, CSS e JavaScript puros (sem frameworks). A fonte vem do Google Fonts, e sem internet o site usa uma fonte padrão.

## Estrutura

```
index.html        estrutura da página (cabeçalho, banner, área principal, rodapé)
css/style.css     todo o visual, com cores definidas em variáveis e modo escuro automático
js/config.js      configurações e o contrato da API (comentado)
js/dados.js       dados de exemplo: 30 produtos, lojas e histórico de preços gerado
js/regras.js      regras de negócio: preço total, menor/maior preço, desconto, lançamento
js/api.js         camada de acesso a dados (objeto `api`): usa os dados de exemplo ou um servidor
js/app.js         interface: estado, filtros, listagem, página do produto, favoritos, alertas e rotas
imagens/          fotos dos produtos (01.webp a 30.webp, o número é o id do produto)
```

Os scripts são carregados nessa ordem no final do `index.html`.

## Funcionalidades

- Busca por nome ou marca; filtros por categoria, marca, loja, faixa de preço e frete grátis; ordenação.
- Seções: Lançamentos (até 45 dias) e Mais vendidos, com carrosséis na página inicial.
- Página do produto: ofertas ordenadas pelo total com frete, melhor preço destacado, gráfico do histórico de 30 dias e botão para a loja.
- Favoritos e alerta de preço, salvos no navegador (`localStorage`).
- Selo "Novo" e selo de queda de preço (−X% em relação ao maior preço dos últimos 30 dias).
- Paginação ("Ver mais"), estados de carregamento e de erro, endereços próprios por produto (`#produto-3`).

## Dados e banco de dados

Hoje os dados vêm de `js/dados.js` (fictícios). Todo acesso a dados passa pelo objeto `api` em `js/api.js`. Para usar um banco de dados, crie um servidor que siga o contrato abaixo e preencha `API_URL` em `js/config.js`. O resto do site não precisa mudar.

```
GET  /api/produtos?q&secao&categoria&marca&loja&min&max&frete&ordem&pagina&limite&ids
     -> { itens:[Produto], total:Number, facetas:{categorias:[], marcas:[], lojas:[]} }
     secao: "lancamentos" | "maisvendidos"
     ordem: "padrao" | "menor" | "economia" | "nome"
GET  /api/produtos/:id  -> Produto
POST /api/cliques       {produtoId, loja}   registra o clique no botão da loja

Produto = { id, nome, marca, categoria, emoji?, imagem?, lancamento:"AAAA-MM-DD", vendas:Number,
            ofertas:[{loja, preco, frete, url, atualizadoEm}],
            historico:[{data:"AAAA-MM-DD", preco}] }
```

Sugestão de tabelas: `produtos`, `lojas`, `ofertas` (produto, loja, preço, frete, link, data) e `historico_precos` (produto, data, menor preço do dia).

## Limitações

- Preços, vendas e histórico são exemplos gerados pelo código, não refletem as lojas reais.
- Os botões "Ir para a loja" abrem a página inicial de cada loja, não o produto.
- Favoritos e alertas ficam só no navegador de quem usa; um alerta por e-mail exige um servidor.
- As fotos são de produtos de marcas reais e servem apenas para demonstração acadêmica.
