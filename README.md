# 🚀 Venkata Satyanarayana Agravarapu — Portfolio

> Modern dark-mode developer portfolio built with Next.js 14, TypeScript, and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?style=flat-square&logo=tailwindcss)

---

## 📁 Folder Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with SEO metadata
│   │   └── page.tsx            # Main page (composes all sections)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx      # Sticky nav with active section tracking
│   │   │   └── Footer.tsx      # Footer with social links
│   │   └── sections/
│   │       ├── Hero.tsx        # Hero with matrix rain + typewriter
│   │       ├── About.tsx       # About with terminal-style JSON card
│   │       ├── Skills.tsx      # Animated skill bars by category
│   │       ├── Experience.tsx  # Timeline experience section
│   │       ├── Projects.tsx    # Project cards grid
│   │       ├── TechStack.tsx   # Tech chips organized by category
│   │       └── Contact.tsx     # Contact form + social links
│   ├── hooks/
│   │   └── useInView.ts        # Scroll-based intersection observer
│   ├── lib/
│   │   └── utils.ts            # Data store + utility functions
│   └── styles/
│       └── globals.css         # Global CSS, animations, custom fonts
├── public/                     # Static assets
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── vercel.json
└── package.json
```

---

## 🧩 Component Breakdown

| Component | Purpose |
|-----------|---------|
| `Navbar` | Fixed navigation with scroll-spy, active section highlighting, mobile menu |
| `Hero` | Canvas matrix rain animation, typewriter role switcher, CTA buttons |
| `About` | Terminal JSON display, bio text, stat cards |
| `Skills` | Categorized skill bars with animated fill on scroll |
| `Experience` | Timeline layout with achievements and tech tags |
| `Projects` | Card grid with type/status badges, tech stack, GitHub/demo links |
| `TechStack` | Tech chips with color-coded dots, organized by category |
| `Contact` | Contact form (hookable to any email API), social links, copy email |
| `Footer` | Brand, social links, back to top |

---

## ⚡ Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for Production

```bash
npm run build
npm start
```

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

**Option A — Vercel CLI:**
```bash
npm i -g vercel
vercel login
vercel
```

**Option B — GitHub Integration:**
1. Push code to GitHub: `git init && git add . && git commit -m "init" && git remote add origin <your-repo> && git push`
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Vercel auto-detects Next.js — click **Deploy**
4. Your site is live at `https://your-project.vercel.app`

### Deploy to Netlify

```bash
npm run build
```

1. Go to [netlify.com](https://netlify.com) → Add new site → Import from Git
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Click **Deploy site**

---

## 🔧 Customization

All personal data lives in `src/lib/utils.ts`:

```ts
export const personalInfo = { name, role, github, linkedin, email, ... }
export const skills = { frontend, backend, database, tools }
export const projects = [...]
export const experience = [...]
export const techStack = [...]
```

To connect the contact form to a real email service, update `handleSubmit` in `Contact.tsx` to call:
- [Resend](https://resend.com) (recommended for Next.js)
- [EmailJS](https://emailjs.com)  
- [Formspree](https://formspree.io)

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary BG | `#080c10` |
| Secondary BG | `#0d1117` |
| Accent Green | `#39d353` |
| Accent Cyan | `#58e6d9` |
| Accent Blue | `#4a9eff` |
| Font Display | Syne |
| Font Mono | JetBrains Mono |
| Font Body | Inter |

---

Built with ❤️ by Venkata Satyanarayana Agravarapu
