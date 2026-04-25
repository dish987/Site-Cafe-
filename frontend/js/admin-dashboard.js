class AdminEstoque {
    constructor() {
        this.tabela = document.getElementById('lista-produtos');
        this.form = document.getElementById('form-produto');
        
        // Carrega os dados iniciais
        this.carregarProdutos();
        
        const btnSalvar = document.querySelector('.btn-save');
        if (btnSalvar) {
            btnSalvar.onclick = () => this.cadastrarNovo();
        }
    }

    async carregarProdutos() {
        try {
            const res = await fetch('http://localhost:3000/estoque-todos');
            const produtos = await res.json();
            this.renderizar(produtos);
        } catch (error) {
            console.error("Erro ao carregar produtos:", error);
        }
    }

    renderizar(produtos) {
    const categorias = ["Salgados", "Doces", "Bebidas", "Cafés"]; // Categorias fixas
        this.tabela.innerHTML = produtos.map(p => {
            const corEstoque = p.estoque <= 0 ? '#e74c3c' : (p.estoque <= 5 ? '#f39c12' : 'transparent');
            const margem = (p.preco - (p.preco_custo || 0)).toFixed(2);
            
            const optionsHTML = categorias.map(cat => 
                `<option value="${cat}" ${p.categoria === cat ? 'selected' : ''}>${cat}</option>`
            ).join('');

            return `
            <tr id="linha-${p.id}">
                <td>${p.id}</td>
                <td>
                    <div class="produto-cell" style="display: flex; align-items: flex-start; gap: 10px;">
                        <img src="${p.imagem}" class="img-mini" style="margin-top: 5px;">
                        <div style="display: flex; flex-direction: column; gap: 5px; flex: 1;">
                            <input type="text" value="${p.nome}" id="edit-nome-${p.id}" style="font-weight: bold;">
                            <textarea id="edit-desc-${p.id}" 
                                placeholder="Descrição do item..." 
                                style="width: 100%; background: rgba(0,0,0,0.2); border: 1px solid var(--glass-border); color: #ccc; border-radius: 4px; padding: 5px; font-size: 0.8rem; resize: vertical; min-height: 40px;"
                            >${p.descricao || ''}</textarea>
                        </div>
                    </div>
                </td>
                <td>
                    <select id="edit-cat-${p.id}" class="input-cat" style="padding: 5px; background: rgba(0,0,0,0.4); color: white; border: 1px solid var(--glass-border);">
                        ${optionsHTML}
                    </select>
                </td>
                <td><input type="number" step="0.01" value="${p.preco}" id="edit-venda-${p.id}" class="input-small" oninput="admin.atualizarMargemVisivel(${p.id})"></td>
                <td><input type="number" step="0.01" value="${p.preco_custo || 0}" id="edit-custo-${p.id}" class="input-small" oninput="admin.atualizarMargemVisivel(${p.id})"></td>
                <td id="margem-${p.id}" class="margem-cell" style="color: ${margem < 0 ? '#e74c3c' : '#27ae60'}">R$ ${margem}</td>
                <td> <input type="number" 
                        value="${p.estoque}" 
                        id="edit-estoque-${p.id}" 
                        class="input-estoque" 
                        style="background-color: ${corEstoque}; color: ${p.estoque <= 5 ? 'white' : 'inherit'}; border-radius: 4px; transition: 0.3s;">
                </td>
                <td class="acoes-cell">
                    <button class="btn-save-inline" onclick="admin.patchProdutos(${p.id})">💾</button>
                    <button class="btn-del-inline" onclick="admin.deletar(${p.id})">🗑️</button>
                </td>
            </tr>`;
        }).join('');
    }

    atualizarMargemVisivel(id) {
        const v = parseFloat(document.getElementById(`edit-venda-${id}`).value) || 0;
        const c = parseFloat(document.getElementById(`edit-custo-${id}`).value) || 0;
        const m = document.getElementById(`margem-${id}`);
        const res = (v - c).toFixed(2);
        
        m.innerText = `R$ ${res}`;
        m.style.color = res < 0 ? "#e74c3c" : "#27ae60";
    }

    async cadastrarNovo() {
        const form = document.getElementById('form-produto');
        const formData = new FormData(form);

        try {
            const res = await fetch('http://localhost:3000/estoque', {
                method: 'POST',
                body: formData
            });

            if (res.ok) {
                alert("Produto cadastrado com sucesso!");
                this.form.reset();
                this.carregarProdutos(); 
            } else {
                alert("Erro ao cadastrar produto.");
            }
        } catch (error) {
            console.error("Erro no POST:", error);
        }
}

    async patchProdutos(id) {
        const dados = {
            nome: document.getElementById(`edit-nome-${id}`).value,
            categoria: document.getElementById(`edit-cat-${id}`).value,
            preco_venda: parseFloat(document.getElementById(`edit-venda-${id}`).value),
            preco_custo: parseFloat(document.getElementById(`edit-custo-${id}`).value),
            estoque: parseInt(document.getElementById(`edit-estoque-${id}`).value),
            descricao: document.getElementById(`edit-desc-${id}`).value
        };

        const res = await fetch(`http://localhost:3000/estoque/${id}`, {
            method: 'PATCH',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(dados)
        });

        if(res.ok) {
            alert("Atualizado com sucesso!");
        } else {
            const erro = await res.json();
            console.error("Erro detalhado do servidor:", erro);
        }
    }

    async deletar(id) {
        if (!confirm("Deseja excluir este item?")) return;

        try {
            const res = await fetch(`http://localhost:3000/estoque/${id}`, { method: 'DELETE' });
            if (res.ok) {
                document.getElementById(`linha-${id}`).remove();
            }
        } catch (error) {
            console.error("Erro no DELETE:", error);
        }
    }
}

const admin = new AdminEstoque();
window.admin = admin;