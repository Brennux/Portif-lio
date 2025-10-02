# Copilot Instructions - Portfolio Minimalista

## Visão Geral do Projeto
Este é um portfólio minimalista construído com Next.js 15, TypeScript, Tailwind CSS v4 e Framer Motion. O design é inspirado em sites clean como cristinagomezruiz.com, focando em simplicidade, elegância e funcionalidade.

## Arquitetura & Estrutura
- **App Router**: Next.js 15 com roteamento baseado em arquivos (`src/app/`)
- **TypeScript**: Modo strict com path mapping (`@/*` → `./src/*`)
- **Styling**: Tailwind CSS v4 com PostCSS, paleta neutra (preto/branco/cinza)
- **Animações**: Framer Motion para transições suaves
- **Dados**: Sistema baseado em JSON para fácil personalização

## Estrutura de Dados (src/data/)
- `personal.json`: Informações pessoais, bio, contatos e redes sociais
- `projects.json`: Array de projetos com metadados (id, título, categoria, imagens)
- `categories.json`: Categorias para página Archive com contadores

## Páginas & Funcionalidades
- **Home** (`/`): Hero section + projetos em destaque
- **Work** (`/work`): Grid de todos os projetos + páginas individuais (`/work/[id]`)
- **Archive** (`/archive`): Categorias organizadas + páginas de categoria (`/archive/[category]`)
- **About** (`/about`): Biografia, foto pessoal e informações de contato
- **Contact** (`/contact`): Formulário funcional com validação

## Componentes Principais
- `Navbar`: Menu fixo com indicador de página ativa
- `Footer`: Links sociais e copyright
- `ProjectCard`: Card interativo para projetos com hover effects
- `Gallery`: Componente para exibir arrays de imagens
- `PageTransition`: Wrapper para animações de entrada/saída

## Padrões de Design
- **Tipografia**: Inter font, text-4xl para títulos, font-light para elegância
- **Espaçamento**: Sistema consistente com space-y-12, py-20 para seções
- **Cores**: Preto (#000), branco (#fff), cinzas (gray-100 a gray-600)
- **Hover States**: Transições suaves com duration-300
- **Responsividade**: Mobile-first com breakpoints md: e lg:

## Comandos de Desenvolvimento
```bash
npm run dev    # Servidor de desenvolvimento
npm run build  # Build de produção
npm run start  # Servidor de produção
```

## Personalização Rápida
1. Editar `src/data/*.json` para atualizar conteúdo
2. Adicionar imagens em `public/images/projects/[projeto-id]/`
3. Componentes seguem padrão: props tipadas, motion para animações
4. Usar `PageTransition` wrapper em todas as páginas

## Considerações Importantes
- Imagens são placeholders - substitua por componente Image do Next.js quando adicionar fotos reais
- Formulário de contato precisa integração com serviço de email (Emailjs, Formspree)
- Tailwind v4 usa PostCSS plugin sem config file tradicional
- Animações respeitam `prefers-reduced-motion` automaticamente
- SEO otimizado com metadata dinâmica baseada em personal.json