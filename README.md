# Multi-AI Platform

A beautiful full-stack Next.js application that allows you to interact with multiple AI models simultaneously. Get responses from ChatGPT, Claude, and Gemini all at once with a single prompt.

## Features

- 🤖 **Multi-AI Integration**: Support for OpenAI (ChatGPT), Anthropic (Claude), and Google (Gemini)
- 🔐 **Secure API Key Management**: Local storage with toggle controls for each model
- 🎨 **Beautiful UI**: Modern design with shadcn/ui components and smooth animations
- 📱 **Responsive Design**: Works perfectly on desktop and mobile devices
- ⚡ **Real-time Responses**: Get responses from all enabled models simultaneously
- 🔄 **State Management**: Zustand for efficient state management
- 🛡️ **Privacy First**: All API keys stored locally, never sent to our servers

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **State Management**: Zustand
- **AI Integration**: Vercel AI SDK
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- API keys for the AI models you want to use

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-multi-platform
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
OPENAI_API_KEY=your_openai_api_key_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here
GOOGLE_API_KEY=your_google_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Setting Up API Keys

1. Navigate to the **Settings** tab
2. Enter your API keys for the models you want to use
3. Toggle the switches to enable/disable specific models
4. Your keys are stored locally and securely

### Using the Chat

1. Go to the **Chat** tab
2. Enter your prompt in the text area
3. Click **Send** to get responses from all enabled models
4. View responses side by side in beautiful cards

## API Key Setup

### OpenAI (ChatGPT)
1. Visit [OpenAI API](https://platform.openai.com/api-keys)
2. Create a new API key
3. Add it to your `.env.local` file as `OPENAI_API_KEY`

### Anthropic (Claude)
1. Visit [Anthropic Console](https://console.anthropic.com/)
2. Create a new API key
3. Add it to your `.env.local` file as `ANTHROPIC_API_KEY`

### Google (Gemini)
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add it to your `.env.local` file as `GOOGLE_API_KEY`

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── ai/
│   │       └── route.ts          # AI API endpoint
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page
├── components/
│   ├── ui/                       # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── switch.tsx
│   │   └── textarea.tsx
│   ├── api-key-manager.tsx       # API key management
│   └── ai-chat.tsx               # Main chat interface
└── lib/
    ├── ai.ts                     # AI integration utilities
    ├── store.ts                  # Zustand store
    └── utils.ts                  # Utility functions
```

## Customization

### Adding New AI Models

1. Update the `models` array in `src/lib/store.ts`
2. Add the model configuration in `src/lib/ai.ts`
3. Update the API route in `src/app/api/ai/route.ts`
4. Add the corresponding environment variable

### Styling

The application uses Tailwind CSS with a custom design system. You can customize colors, spacing, and other design tokens in:

- `src/app/globals.css` - CSS variables and custom styles
- `tailwind.config.ts` - Tailwind configuration

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your environment variables in the Vercel dashboard
4. Deploy!

### Other Platforms

The application can be deployed to any platform that supports Next.js:

- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

Built with ❤️ using Next.js, AI SDK, and modern web technologies.
