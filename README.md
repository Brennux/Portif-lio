# Portfolio Minimalista

Um portfólio minimalista e elegante construído com Next.js 15, TypeScript e Tailwind CSS, inspirado no design clean e moderno.

## ✨ Características

- **Design Minimalista**: Layout clean com paleta de cores neutra (preto, branco, cinza)
- **Responsivo**: Adaptado para todos os dispositivos
- **Animações Suaves**: Transições elegantes com Framer Motion
- **Navegação Intuitiva**: Menu fixo com navegação suave
- **Estrutura Organizada**: Fácil personalização através de arquivos JSON

## 🚀 Páginas Incluídas

- **Home**: Apresentação minimalista com destaque visual
- **Work**: Lista de projetos principais com cards interativos  
- **Archive**: Índice de categorias organizadas
- **About**: Biografia com foto pessoal e informações de contato
- **Contact**: Formulário funcional para contato

## 🛠️ Tecnologias

- [Next.js 15](https://nextjs.org/) - React Framework com App Router
- [TypeScript](https://www.typescriptlang.org/) - Type Safety
- [Tailwind CSS v4](https://tailwindcss.com/) - Styling
- [Framer Motion](https://www.framer.com/motion/) - Animações
- [Inter Font](https://fonts.google.com/specimen/Inter) - Tipografia

## 📦 Instalação e Uso

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar build de produção
npm run start
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🎨 Personalização

### 1. Informações Pessoais
Edite `src/data/personal.json`:
```json
{
  "name": "Seu Nome",
  "title": "Seu Título",
  "bio": "Sua biografia...",
  "email": "seu@email.com",
  "social": {
    "instagram": "https://instagram.com/seuusuario",
    "behance": "https://behance.net/seuusuario"
  }
}
```

### 2. Projetos
Adicione seus projetos em `src/data/projects.json`:
```json
{
  "id": "projeto-id",
  "title": "Nome do Projeto", 
  "description": "Descrição...",
  "category": "categoria",
  "featured": true,
  "coverImage": "/images/projects/projeto/cover.jpg",
  "images": ["array", "de", "imagens"],
  "year": "2024"
}
```

### 3. Categorias
Configure categorias em `src/data/categories.json` para a página Archive.

### 4. Imagens
Organize suas imagens em `public/images/`:
```
public/images/
├── hero-image.jpg
├── about-photo.jpg  
└── projects/
    ├── projeto1/
    │   ├── cover.jpg
    │   └── 1.jpg
    └── projeto2/
        └── ...
```

## 🎯 Estrutura do Projeto

```
src/
├── app/                    # App Router do Next.js
│   ├── work/              # Página de trabalhos
│   ├── archive/           # Arquivo/categorias
│   ├── about/             # Sobre você
│   └── contact/           # Contato
├── components/            # Componentes reutilizáveis
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ProjectCard.tsx
│   └── Gallery.tsx
└── data/                  # Dados JSON
    ├── personal.json      # Informações pessoais
    ├── projects.json      # Lista de projetos
    └── categories.json    # Categorias do arquivo
```

## 📝 To-Do

- [ ] Adicionar suas imagens reais
- [ ] Personalizar informações nos arquivos JSON
- [ ] Integrar formulário de contato com serviço de email
- [ ] Otimizar imagens para web
- [ ] Configurar domínio customizado
- [ ] Adicionar Google Analytics (opcional)

## 🚀 Deploy

### Vercel (Recomendado)
1. Conecte seu repositório no [Vercel](https://vercel.com)
2. Deploy automático a cada push na branch main

### Netlify
1. Conecte seu repositório no [Netlify](https://netlify.com)
2. Configure build command: `npm run build`
3. Publish directory: `.next`

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.
