
# Villa Do Café

Um sistema completo de cardápio digital e gestão de estoque desenvolvido para cafeterias. O projeto une uma interface atraente para o cliente final com um painel administrativo robusto para o controle de produtos e insumos.

---

## 🚀 Funcionalidades

### **🌐 Front-end (Cliente)**
* **Cardápio Dinâmico:** Exibição em tempo real dos produtos cadastrados no banco de dados.
* **Filtros Inteligentes:** Separação por categorias (Salgados, Doces, Bebidas, Cafés).
* **Status de Disponibilidade:** Itens sem estoque são automaticamente marcados como **"Esgotado"** e exibidos em tons de cinza.
* **Design Responsivo:** Adaptado para uma navegação fluida em computadores e dispositivos móveis.

### **🛠️ Back-end & Admin (Gestão)**
* **Dashboard Administrativo:** Interface para controle total do inventário.
* **CRUD de Produtos:** Cadastro, edição, visualização e exclusão de itens.
* **Sistema de Upload:** Integração para envio de fotos reais dos produtos.
* **Análise de Custo:** Cálculo automático de margem de lucro (Preço de Venda vs. Preço de Custo).
* **Alertas de Estoque:** Destaque visual para itens com estoque baixo ou zerado.

---

## 🛠️ Tecnologias Utilizadas

### **Linguagens e Ferramentas**
* **HTML5 / CSS3:** Estrutura e estilização personalizada.
* **JavaScript (ES6+):** Lógica de manipulação do DOM e integração com API.
* **Node.js:** Ambiente de execução para o servidor.

### **Bibliotecas e Dependências**
* **Express:** Framework para criação de rotas e APIs.
* **SQLite3:** Banco de dados relacional leve para armazenamento local.
* **Multer:** Middleware para processamento de uploads de arquivos.
* **CORS:** Segurança e controle de acesso entre Front e Back.

---

## 📦 Como Instalar e Rodar

### **1. Pré-requisitos**
Certifique-se de ter o **Node.js** instalado em sua máquina.

### **2. Instalação**
Clone o repositório e instale as dependências:
```bash
# Clone o repositório
git clone https://github.com/dish987/Site-Cafe-.git

# Acesse a pasta
cd SiteCafeteria

# Instale as dependências
npm install
```

### **3. Configuração do Banco de Dados**
Antes de iniciar o servidor pela primeira vez, crie o arquivo do banco de dados:
```bash
node init-db.js
```

### **4. Execução**
Inicie o servidor Node:
```bash
node --watch server.js
```
*O servidor rodará por padrão em: `http://localhost:3000`*

---

## 📂 Estrutura de Arquivos Principal

* `index.html`: Página principal do cliente.
* `server.js`: Servidor Express e rotas da API.
* `init-db.js`: Script de inicialização do SQLite.
* `admin-dashboard.js`: Lógica do painel de administração.
* `cardapio.js`: Lógica de renderização do cardápio público.
* `/uploads`: Pasta onde as imagens dos produtos são armazenadas.

---
**[Link para ver o resultado](https://www.linkedin.com/feed/update/urn:li:activity:7450970638288044032/)**

**Desenvolvido por João Guilherme Dorini** _Estudante de Análise e Desenvolvimento de Sistemas_
