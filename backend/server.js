import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import multer from 'multer';
import path from 'path';
import fs from 'fs';


const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('./estoqueProdutos.db');
const PORT = 3000;
app.use('/uploads', express.static(path.resolve('uploads')));

// Configuração Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// GET
app.get('/estoque-todos', (req, res) => {
    const URL_SERVIDOR = `${req.protocol}://${req.get('host')}`; 
    
    db.all("SELECT * FROM produtos", [], (err, rows) => {
        if (err) return res.status(500).json({ erro: err.message });
        
        const produtos = rows.map(p => {
            // Remove barras extras no início
            let caminhoLimpo = p.imagem ? p.imagem.replace(/\\/g, '/') : null;
            if (caminhoLimpo && !caminhoLimpo.startsWith('/')) {
                caminhoLimpo = '/' + caminhoLimpo;
            }

            return {
                ...p,
                preco: p.preco_venda,
                imagem: caminhoLimpo ? `${URL_SERVIDOR}${caminhoLimpo}` : null
            };
        });
        res.json(produtos);
    });
});

// POST
app.post('/estoque', upload.single('imagem'), (req, res) => {
    const { nome, categoria, preco_venda, preco_custo, estoque, descricao } = req.body;
    const imagemPath = req.file ? `/uploads/${req.file.filename}` : null;

    const query = `INSERT INTO produtos (nome, categoria, preco_venda, preco_custo, estoque, imagem, descricao) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    
    db.run(query, [nome, categoria, preco_venda, preco_custo, estoque, imagemPath, descricao], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ id: this.lastID });
    });
});

// PATCH
app.patch('/estoque/:id', (req, res) => {
    const { id } = req.params;
    const { nome, categoria, preco_venda, preco_custo, estoque, descricao } = req.body;

    const query = `UPDATE produtos SET nome = ?, categoria = ?, preco_venda = ?, preco_custo = ?, estoque = ?, descricao = ? WHERE id = ?`;
    
    db.run(query, [nome, categoria, preco_venda, preco_custo, estoque, descricao, id], function(err) {
        if (err) {
            console.error("Erro no Banco:", err.message);
            return res.status(500).json({ erro: err.message });
        }
        res.json({ atualizado: true });
    });
});

// DELETE
app.delete('/estoque/:id', (req, res) => {
    const { id } = req.params;

    db.get(`SELECT imagem FROM produtos WHERE id = ?`, [id], (err, produto) => {
        if (err || !produto) return res.status(500).json({ erro: "Produto não encontrado" });

        db.run(`DELETE FROM produtos WHERE id = ?`, [id], function(err) {
            if (err) return res.status(500).json({ erro: err.message });

            if (produto.imagem) {
                const caminhoImagem = path.join(process.cwd(), produto.imagem);

                if (fs.existsSync(caminhoImagem)) {
                    try {
                        fs.unlinkSync(caminhoImagem); // Deletar a imagem na pasta 
                        console.log("Arquivo deletado:", caminhoImagem);
                    } catch (e) {
                        console.error("Erro ao deletar arquivo físico:", e.message);
                    }
                } else {
                    console.log("A imagem não existia na pasta, deletando apenas do banco.");
                }
            }

            res.json({ deletado: true });
        });
    });
});

app.listen(PORT, () => console.log(`Servidor: http://localhost:${PORT}`));