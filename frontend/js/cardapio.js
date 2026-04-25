class CardapioCafa {
    constructor() {
        this.container = document.getElementById('cardapio-geral');
        this.produtosFull = []; // Memória para não precisar ir no banco
        this.init();
    }

    async init() {
        await this.buscarProdutos();
        this.renderizar('Todos');
    }

    async buscarProdutos() {
        try {
            const res = await fetch('http://localhost:3000/estoque-todos');
            const dados = await res.json();
            this.produtosFull = dados.filter(p => p.ativo !== 0);
        } catch (error) {
            console.error("Erro ao carregar banco de dados:", error);
            this.container.innerHTML = "<p>Erro ao carregar o cardápio.</p>";
        }
    }

    renderizar(categoria) {
        const filtrados = categoria === 'Todos' 
            ? this.produtosFull 
            : this.produtosFull.filter(p => p.categoria === categoria);

        if (filtrados.length === 0) {
            this.container.innerHTML = `<p style="text-align:center; width:100%; grid-column: 1/-1;">Nenhum item encontrado em ${categoria}.</p>`;
            return;
        }

        this.container.innerHTML = filtrados.map(p => {
            // Verifica se tem estoque
            const esgotado = p.estoque <= 0;

            return `
            <div class="card-item ${esgotado ? 'esgotado' : ''}">
                <img src="${p.imagem}" alt="${p.nome}" style="${esgotado ? 'filter: grayscale(1);' : ''}">
                <div class="textosCard">
                    <div>
                        <h5>${p.nome} ${esgotado ? '<span class="badge-esgotado">(Esgotado)</span>' : ''}</h5>
                        <p class="categoria-label">${p.categoria}</p>
                        <p class="descricao-produto">${p.descricao || ''}</p>
                    </div>
                    <div class="preco-container">
                        <span class="preco">R$ ${p.preco.toFixed(2)}</span>
                    </div>
                </div>
            </div>
            `;
        }).join('');
    }
}

const cardapio = new CardapioCafa();


window.filtrar = (cat) => {
    cardapio.renderizar(cat);
};