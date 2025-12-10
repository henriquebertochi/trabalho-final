# Matuê Programador - Portfolio Next.js

## 📋 Descrição Geral do Projeto

Este projeto representa a migração de um portfolio pessoal estático (HTML/CSS/JS) para Next.js, aproveitando as diferentes estratégias de renderização do framework para otimizar performance, SEO e experiência do usuário.

O site é um portfolio temático com personalidade trap/hip-hop, apresentando informações profissionais de forma criativa e descontraída. A migração para Next.js permite explorar renderização híbrida, onde cada página utiliza a estratégia mais adequada às suas necessidades específicas.

---

## 🏗️ Arquitetura e Renderização

### Páginas Implementadas

#### 1. **Home (`/`)** - SSG (Static Site Generation)
- **Arquivo:** `app/page.js`
- **Tipo de Renderização:** Static Site Generation
- **Justificativa Técnica:** A página inicial contém conteúdo completamente estático (foto de perfil, nome, localização e slogan). Como não há dados que mudam frequentemente, gerar o HTML no momento do build resulta em carregamento instantâneo, melhor SEO e menor carga no servidor. O Next.js pré-renderiza a página uma única vez durante o build, servindo HTML puro para todos os usuários.

#### 2. **Portfolio (`/portfolio`)** - ISR (Incremental Static Regeneration)
- **Arquivo:** `app/portfolio/page.js`
- **Tipo de Renderização:** Incremental Static Regeneration
- **Configuração:** `export const revalidate = 60` (revalidação a cada 60 segundos)
- **Justificativa Técnica:** A página de portfolio contém projetos e skills que podem ser atualizados periodicamente. O ISR oferece o melhor dos dois mundos: performance de uma página estática com a capacidade de atualização automática. A cada 60 segundos, após uma requisição, o Next.js regenera a página em background, garantindo conteúdo atualizado sem sacrificar performance. Ideal para conteúdo que muda ocasionalmente, como novos projetos ou atualizações de skills.

#### 3. **Contato (`/contato`)** - CSR (Client-Side Rendering)
- **Arquivo:** `app/contato/page.js`
- **Tipo de Renderização:** Client-Side Rendering
- **Diretiva:** `'use client'`
- **Justificativa Técnica:** A página de contato contém um formulário interativo com gerenciamento de estado React (controle de inputs, validação, feedback de envio). Como requer interatividade imediata do usuário e não beneficia de SEO (formulários não precisam ser indexados), o CSR é a escolha ideal. O JavaScript é executado no navegador, permitindo atualizações instantâneas da interface conforme o usuário digita e interage com o formulário.

---

## 🎨 Componentes e Estrutura

### Componentes Reutilizáveis

- **Header** (`components/Header.js`): Navegação global com links para todas as páginas
- **SocialIcons** (`components/SocialIcons.js`): Ícones de redes sociais SVG otimizados

### Estilização

- **globals.css**: Estilos globais com tema cyberpunk/neon
- Animações CSS customizadas (gradientes animados, efeitos neon, transições suaves)
- Design responsivo para dispositivos móveis

---

## 🚀 Deploy e Tecnologias

### Stack Tecnológica
- **Framework:** Next.js 14+ (App Router)
- **Linguagem:** JavaScript/React
- **Estilização:** CSS puro customizado (sem frameworks CSS)
- **Animações:** CSS Keyframes nativas
- **Deploy:** Vercel

### Deploy
O projeto está configurado para deploy automático na Vercel, aproveitando:
- Build otimizado automático
- Cache inteligente de páginas estáticas
- Edge Network global para baixa latência
- Regeneração incremental automática (ISR)

---

## 📊 Análise de Performance - Lighthouse

### Metodologia
A análise foi realizada utilizando o Google Lighthouse em modo incógnito para evitar interferências de extensões do navegador. As métricas foram coletadas para cada página do projeto.

### Resultados - Projeto Original (HTML/CSS/JS)
*(A ser preenchido com os dados da análise)*

| Página | Performance | Acessibilidade | Boas Práticas | SEO |
|--------|-------------|----------------|---------------|-----|
| Home   | - | - | - | - |
| Portfolio | - | - | - | - |
| Contato | - | - | - | - |

### Resultados - Projeto Next.js (Vercel)
*(A ser preenchido com os dados da análise)*

| Página | Performance | Acessibilidade | Boas Práticas | SEO |
|--------|-------------|----------------|---------------|-----|
| Home (SSG)   | - | - | - | - |
| Portfolio (ISR) | - | - | - | - |
| Contato (CSR) | - | - | - | - |

### Análise Comparativa
*(A ser preenchido após coleta dos dados)*

**Melhorias Observadas:**
- ...

**Áreas de Atenção:**
- ...

**Impacto das Estratégias de Renderização:**
- **SSG (Home):** Esperado melhor performance e SEO devido ao HTML pré-renderizado
- **ISR (Portfolio):** Performance próxima ao SSG com benefício de atualização automática
- **CSR (Contato):** Possível score menor de SEO (aceitável para formulário), mas interatividade otimizada

---

## 🎯 Frontend Desacoplado

Este projeto representa uma abordagem de **frontend desacoplado (Jamstack)** pelas seguintes razões:

1. **Separação de Responsabilidades:** O frontend Next.js é independente de qualquer backend específico, podendo consumir APIs de diferentes fontes
2. **Renderização Híbrida:** Diferentes estratégias de renderização são escolhidas por página, não por limitação tecnológica
3. **Deploy Independente:** O frontend pode ser atualizado e deployado sem afetar sistemas backend
4. **Escalabilidade:** Páginas estáticas podem ser servidas via CDN globalmente, reduzindo carga em servidores
5. **Flexibilidade:** Fácil integração com headless CMS, APIs externas ou microserviços no futuro

A arquitetura permite que o projeto evolua adicionando novas funcionalidades (como integração com CMS, autenticação, etc.) sem refatoração completa, apenas conectando novos serviços às páginas existentes.

---

## 🛠️ Como Executar Localmente

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Rodar build de produção
npm start
```

Acesse `http://localhost:3000`

---

## 📝 Conclusão

A migração para Next.js demonstrou como escolher conscientemente estratégias de renderização pode otimizar tanto a experiência do usuário quanto a eficiência do desenvolvimento. Cada página utiliza a abordagem mais adequada às suas necessidades específicas, resultando em um site rápido, escalável e fácil de manter.

As métricas do Lighthouse (a serem completadas) irão validar quantitativamente os benefícios dessa arquitetura híbrida, especialmente em termos de performance, SEO e boas práticas de desenvolvimento web moderno.