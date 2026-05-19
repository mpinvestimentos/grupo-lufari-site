# Grupo Lufari — Site Institucional

Site premium desenvolvido em **Next.js 14 + Tailwind CSS + Framer Motion**.

## 🚀 Deploy no Vercel (passo a passo)

### 1. Pré-requisitos
- Node.js 18+
- Conta no [GitHub](https://github.com)
- Conta no [Vercel](https://vercel.com)

### 2. Publicar no GitHub
```bash
cd grupo-lufari
git init
git add .
git commit -m "feat: site inicial Grupo Lufari"
git remote add origin https://github.com/SEU_USUARIO/grupo-lufari.git
git push -u origin main
```

### 3. Deploy no Vercel
1. Acesse [vercel.com](https://vercel.com) e faça login
2. Clique em **"Add New > Project"**
3. Importe o repositório `grupo-lufari`
4. Clique em **"Deploy"** — pronto!

---

## 🛠 Desenvolvimento local

```bash
npm install
npm run dev
```
Acesse: `http://localhost:3000`

---

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx          # Layout raiz + SEO metadata
│   ├── page.tsx            # Página principal (monta as seções)
│   └── globals.css         # Estilos globais + variáveis CSS
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Barra de navegação
│   │   └── Footer.tsx      # Rodapé
│   │
│   └── sections/
│       ├── HeroSection.tsx         # Hero com dashboard
│       ├── StatsSection.tsx        # Estatísticas/credibilidade
│       ├── PilarsSection.tsx       # 5 pilares de serviços
│       ├── ProblemsSection.tsx     # Problemas comuns
│       ├── DifferentialSection.tsx # Diferencial + comparativo
│       ├── EducationalSection.tsx  # Conteúdos educacionais
│       └── CtaSection.tsx          # CTA final
│
└── lib/
    └── constants.ts        # Dados de contato, links e animações
```

---

## ✏️ Personalizações principais

### Dados de contato
Edite `/src/lib/constants.ts`:
```ts
export const CONTACT = {
  whatsapp: '5521999999999',  // ← Seu número aqui
  email: 'contato@grupolufari.com.br',
  ...
};
```

### Redes sociais
No mesmo arquivo `constants.ts`:
```ts
export const SOCIAL = {
  instagram: 'https://instagram.com/grupolufari',
  linkedin: 'https://linkedin.com/company/grupolufari',
  ...
};
```

### Link de agendamento
```ts
export const BOOKING_LINK = 'https://calendly.com/grupolufari'; // ← Seu Calendly
```

### Adicionar vídeos e PDFs
Em `/src/components/sections/EducationalSection.tsx`, localize os comentários `// TODO: Substitua` e preencha os campos `videoUrl` e `pdfUrl`.

### Cores
Em `/tailwind.config.js`, edite os valores em `theme.extend.colors`.

---

## 🎨 Identidade Visual

| Token | Valor | Uso |
|-------|-------|-----|
| `petroleum-500` | `#1a7a8f` | Azul petróleo principal |
| `lufari-orange` | `#E07B2A` | Laranja premium |
| `dark-900` | `#0d0d0d` | Fundo escuro |

---

Desenvolvido por **GrupoLUFARI** | Rio de Janeiro, RJ
