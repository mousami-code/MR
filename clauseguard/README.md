# 🛡️ ClauseGuard - AI Contract Risk Analysis

> **Built for AI Agents Assemble Hackathon 2024**

ClauseGuard is an AI-powered contract analysis tool that helps businesses identify risky clauses, understand their implications, and negotiate better terms.

![ClauseGuard Demo](./demo.png)

## ✨ Features

- **📄 Multi-Format Support** - Upload PDF or DOCX contracts
- **🤖 Multi-Model AI** - Choose between Claude, GPT-4, or Gemini
- **⚠️ Risk Detection** - Identifies 15+ categories of risky clauses
- **📝 Plain English Explanations** - No legal jargon
- **💡 Counter-Proposals** - AI-generated negotiation language
- **📅 Renewal Tracking** - Never miss a contract deadline
- **🔒 100% Private** - Your data never leaves your browser

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- API key from one of:
  - [Anthropic](https://console.anthropic.com/) (Claude)
  - [OpenAI](https://platform.openai.com/) (GPT-4)
  - [Google AI](https://makersuite.google.com/) (Gemini)

### Installation

```bash
# Clone the repository
git clone https://github.com/mousami-code/MR.git
cd MR/clauseguard

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 How It Works

1. **Upload** - Drag & drop your contract (PDF/DOCX)
2. **Select AI** - Choose your preferred AI model
3. **Analyze** - AI scans every clause for risks
4. **Review** - See flagged clauses with explanations
5. **Negotiate** - Use counter-proposals to get better terms

## 🤖 Supported AI Models

| Provider | Models | Best For |
|----------|--------|----------|
| Anthropic | Claude 3.5 Sonnet, Claude 3 Opus | Complex reasoning, long contracts |
| OpenAI | GPT-4o, GPT-4 Turbo | Fast analysis, good accuracy |
| Google | Gemini 2.0 Flash, Gemini 1.5 Pro | Large documents, cost-effective |

## ⚠️ Risk Categories Detected

- Auto-renewal clauses
- Termination penalties
- Liability exposure
- Indemnification traps
- IP transfers
- Confidentiality overreach
- Payment term issues
- Non-compete restrictions
- Unfavorable jurisdiction
- Force majeure gaps
- Data privacy risks
- Warranty limitations
- Assignment restrictions

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **State**: Zustand
- **Document Parsing**: pdf-parse, mammoth
- **AI Integration**: Direct API calls (Anthropic, OpenAI, Google)

## 📁 Project Structure

```
clauseguard/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── analyze/    # AI analysis endpoint
│   │   │   └── parse/      # Document parsing endpoint
│   │   ├── page.tsx        # Main application
│   │   └── layout.tsx      # Root layout
│   ├── components/
│   │   ├── AnalysisResults.tsx
│   │   ├── FileUpload.tsx
│   │   ├── Hero.tsx
│   │   ├── ModelSelector.tsx
│   │   ├── Navbar.tsx
│   │   └── RiskCard.tsx
│   ├── lib/
│   │   ├── ai-service.ts   # Multi-model AI service
│   │   ├── document-parser.ts
│   │   └── prompts.ts      # AI prompts
│   ├── store/
│   │   └── contractStore.ts
│   └── types/
│       └── index.ts
└── package.json
```

## 🔐 Privacy & Security

- **Zero Trust**: Your contracts never touch our servers
- **Client-Side**: All analysis happens in your browser
- **API Direct**: You use your own API keys
- **No Storage**: Nothing is saved after you close the tab

## 🏆 Hackathon Submission

This project is built for the **AI Agents Assemble Hackathon** with focus on:

1. **Cline Prize Track** - Built with multi-model AI support
2. **Real Business Value** - Solves actual contract review pain
3. **Modern UX** - Beautiful, intuitive interface
4. **Production Ready** - Clean code, proper error handling

## 📜 License

MIT License - feel free to use and modify!

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing`)
5. Open a Pull Request

---

Built with ❤️ by [Mousami](https://github.com/mousami-code) for the AI Agents Assemble Hackathon
