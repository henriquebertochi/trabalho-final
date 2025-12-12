# 📄 README: Matuê Programador - Full Stack do Trap

Este é o código-fonte de um portfólio pessoal construído com **Next.js** (App Router) e estilizado com um tema vibrante estilo "Trapper/Neon". O projeto demonstra o uso de diferentes estratégias de renderização do Next.js (SSG, ISR, CSR) para otimizar a performance, conforme detalhado no relatório técnico.

---

### 💻 Stack e Funcionalidades

| Item | Tecnologia / Detalhe | Finalidade |
| :--- | :--- | :--- |
| **Framework** | Next.js (versão 13+, App Router) | Roteamento e Renderização Otimizada. |
| **Estilização** | CSS Global | Tema Dark/Neon com animações e gradientes avançados. |
| **Home Page (`/`)** | **SSG (Static Site Generation)** | Desempenho máximo (Performance > 98), conteúdo gerado no *build*. |
| **Portfólio (`/portfolio`)** | **ISR (Incremental Static Regeneration)** | Conteúdo revalidado a cada 60 segundos (`export const revalidate = 60`), equilibrando performance e atualização. |
| **Contato (`/contato`)** | **CSR (Client-Side Rendering)** | Formulário interativo (`'use client'`, `useState`) para interações dinâmicas. |

---

### ⚙️ Acesse o projeto no Vercel
- https://trabalho-final-eight-mu.vercel.app/

### ⚙️ Como Executar o Projeto Localmente

Siga os passos abaixo para configurar e rodar o portfólio na sua máquina.

#### 1. Pré-requisitos
Você precisa ter o **Node.js** (versão LTS recomendada) instalado.

#### 2. Clonar e Navegar

Primeiro, clone o repositório e entre na pasta do projeto:

```bash
# Clone o repositório
git clone [URL_DO_SEU_REPOSITORIO]

# Navegue para a pasta do projeto
cd [nome-da-pasta-do-projeto]
3. Instalar Dependências
O Next.js é a dependência principal. Instale usando seu gerenciador de pacotes preferido:

Bash

# Com npm
npm install

# Ou com yarn
yarn install
4. Rodar o Servidor de Desenvolvimento
Inicie o servidor de desenvolvimento. Ele usará o Fast Refresh e estará acessível para testes locais:

Bash

# Com npm
npm run dev

# Ou com yarn
yarn dev
O projeto estará rodando em http://localhost:3000.

5. Gerar Build para Produção (Opcional)
Se você deseja testar a versão otimizada ou preparar para o deploy (o que dispara o SSG/ISR):

Bash

# 1. Gerar o build (cria a pasta .next/)
npm run build

# 2. Rodar a versão de produção (acessível em http://localhost:3000)
npm start