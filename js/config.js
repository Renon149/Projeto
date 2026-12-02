/* ============ CONFIGURAÇÃO ============
   API_URL vazio = usa os dados de exemplo (MOCK) abaixo.
   Quando o back-end existir, preencha com a URL dele, por exemplo "https://meusite.com".
   Contrato esperado da API:
   GET  /api/produtos?q&secao&categoria&marca&loja&min&max&frete&ordem&pagina&limite&ids
        -> { itens:[Produto], total:Number, facetas:{categorias:[],marcas:[],lojas:[]} }
        secao: "lancamentos" (lançados há até 45 dias) | "maisvendidos"
        ordem: "padrao" (depende da seção) | "menor" | "economia" | "nome"
   GET  /api/produtos/:id  -> Produto
   POST /api/cliques  {produtoId, loja}  -> registra o clique (afiliado/estatística)
   Produto = { id, nome, marca, categoria, emoji?, imagem?, lancamento:"AAAA-MM-DD", vendas:Number,
               ofertas:[{loja, preco, frete, url, atualizadoEm}],
               historico:[{data:"AAAA-MM-DD", preco}] }  (preço mínimo total por dia) */
const CONFIG={API_URL:"",TAM:8};

