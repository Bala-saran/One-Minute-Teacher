# One Minute Teacher ⚡📚

> An AI-powered micro-learning app that explains any topic clearly in under a minute — powered by **Groq's ultra-fast LLM inference** and built with Next.js 14 + React 19.

---

## 💡 Concept

Learning something new shouldn't take hours. **One Minute Teacher** lets users type any topic or question and instantly receive a clear, concise explanation — delivered at blazing speed thanks to Groq's inference engine.

Ask about anything:
- *"Explain neural networks"*
- *"What is ACID in databases?"*
- *"How does TCP/IP work?"*

Get a sharp, human-readable answer in seconds. No fluff, no filler — just learning.

---

## ⚡ Why Groq?

[Groq](https://groq.com) is the fastest LLM inference provider available today — delivering responses at **hundreds of tokens per second**, far exceeding traditional GPU-based APIs. This makes One Minute Teacher feel instant and frictionless — exactly what a one-minute learning experience needs.

```ts
import { groq } from "@ai-sdk/groq"
```

---

## ✨ Features

- 🤖 **AI-Powered Explanations** — Groq LLM via Vercel AI SDK
- ⚡ **Ultra-Fast Responses** — Sub-second inference with Groq
- 📊 **Learning Analytics** — Vercel Analytics for usage insights
- 🌗 **Dark / Light Mode** — via next-themes
- 📱 **Fully Responsive** — Tailwind CSS v4 mobile-first design
- ♿ **Accessible UI** — Radix UI + shadcn/ui components
- 🔤 **Geist Font** — Vercel's modern typeface for clean readability

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| UI Library | React 19 |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui + Radix UI |
| AI SDK | Vercel AI SDK (`ai`) |
| LLM Provider | Groq (`@ai-sdk/groq`) |
| Analytics | Vercel Analytics |
| Forms | React Hook Form + Zod |
| Charts | Recharts |
| Font | Geist (Vercel) |
| Package Manager | pnpm |

---

## 🏗️ Architecture

```
User types a topic
        │
        ▼
Next.js App Router (frontend)
        │
        ▼
  API Route / Server Action
        │
        ▼
  Vercel AI SDK  ──▶  Groq Inference API
        │                  (ultra-fast LLM)
        ▼
Streamed response → UI renders in real time
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- pnpm
- [Groq API Key](https://console.groq.com)

### Installation

```bash
git clone https://github.com/Bala-saran/One-MInute-Teacher.git
cd One-MInute-Teacher
pnpm install
```

### Environment Variables

```env
GROQ_API_KEY=your_groq_api_key
```

### Run Locally

```bash
pnpm dev
```

Open `http://localhost:3000`

---

## 📁 Project Structure

```
One-MInute-Teacher/
├── app/               # Next.js App Router — pages & API routes
├── components/        # UI components (chat, input, cards)
├── hooks/             # Custom React hooks
├── lib/               # AI config, utilities
├── styles/            # Global CSS
└── public/            # Static assets
```

---

## 📜 Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start development server |
| `pnpm build` | Production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run Next.js linter |

---

## 👨‍💻 Author

**Bala-saran** — [@Bala-saran](https://github.com/Bala-saran)

- 🌐 Portfolio: [balasarans-portfolio.netlify.app](https://balasarans-portfolio.netlify.app)
- 💼 LinkedIn: [linkedin.com/in/balasaran-v-380523309](https://linkedin.com/in/balasaran-v-380523309)

---

## 📜 License

Open for learning and personal use.
