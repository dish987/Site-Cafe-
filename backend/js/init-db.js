import sqlite3 from 'sqlite3';

const dbProdutos = new sqlite3.Database('./estoqueProdutos.db');

dbProdutos.serialize(() => {
    dbProdutos.run(`CREATE TABLE IF NOT EXISTS produtos(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            preco_venda REAL NOT NULL,
            preco_custo REAL, 
            estoque INTEGER DEFAULT 0,
            categoria TEXT,
            imagem TEXT,
            descricao TEXT,
            ativo INTEGER DEFAULT 1
        )
    `);

    console.log('Banco de Dados criado!');
}) 

dbProdutos.close();
