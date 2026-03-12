# 🇮🇳 BharatInsight — AI-Driven India Data Platform

A professional multi-tenant analytics platform built with Indian public data, powered by Gemini AI.

## 🚀 Live Demo
[Deployed on Vercel] — Add your link here

## ✨ Features

### Landing Page
- Dark mode with gradient mesh background
- Typewriter hero animation
- Bento Grid layout with scroll-reveal effects
- Animated stats counter
- Responsive design

### Analytics Dashboard
- **100,000+ row virtualization** via TanStack Virtual
- **Fuzzy search** with Fuse.js across all columns
- **Multi-column filtering** (State, Year)
- Sticky headers with sortable columns
- Keyboard navigation support

### Multi-Tenant Architecture
- 3 Departments: Agriculture 🌾 | Health 🏥 | Education 📚
- Instant theme + data switching (no page refresh)
- Role-based access: **Admin** (edit/delete) | **Viewer** (read-only)
- Zustand for global state management

### Gemini AI Integration
- Streaming token-by-token responses
- "Thinking..." indicator before final answer
- Context-aware: uses active filters in prompts
- Custom prompt input

### UI/UX
- **Cmd+K** command palette
- Shimmer skeleton loaders
- Framer Motion animations
- Syne + DM Sans typography

## 🛠 Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 14 + TypeScript |
| Styling | Tailwind CSS + Framer Motion |
| State | Zustand |
| Data Fetching | TanStack Query |
| Virtualization | TanStack Virtual |
| Search | Fuse.js |
| AI | Google Gemini API |
| Command Palette | cmdk |
| Hosting | Vercel |

## ⚙️ Setup

```bash
# 1. Install dependencies
npm install

# 2. Setup environment
cp .env.local.example .env.local
# Add your Gemini API key from aistudio.google.com

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🔑 Environment Variables

```env
GEMINI_API_KEY=your_key_here  # From aistudio.google.com
```

## 📁 Architecture

```
bharat-insight/
├── app/
│   ├── page.tsx              # Landing page
│   ├── dashboard/page.tsx    # Dashboard
│   └── api/ai/route.ts       # Gemini API route
├── components/
│   ├── dashboard/
│   │   ├── Navbar.tsx        # Top nav + dept switcher
│   │   ├── Sidebar.tsx       # Icon sidebar
│   │   ├── DataGrid.tsx      # Virtualized grid
│   │   └── AIPanel.tsx       # Gemini streaming panel
│   └── ui/
│       └── CommandPalette.tsx
├── store/
│   └── appStore.ts           # Zustand global state
└── lib/
    └── dataGenerator.ts      # 50k row data generation
```

## 🎯 Key Design Decisions

**Virtualization**: TanStack Virtual renders only visible rows, enabling smooth 100k+ row performance without pagination.

**Data Generation**: Seeded random data generator creates consistent, realistic Indian government data across departments.

**AI Context**: Gemini prompts include active filter state, ensuring responses are relevant to what the user is viewing.

**Multi-tenancy**: Single Zustand store manages department context; components subscribe reactively for instant updates.

## 📧 Submission
Built for: Regrip India Private Limited Frontend Engineering Assignment
