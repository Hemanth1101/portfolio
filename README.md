# 🚀 Hemanth Reddy - AI Portfolio

Welcome to my interactive AI-powered portfolio! This is a modern, responsive portfolio built with Next.js that showcases my expertise in AI, Machine Learning, and Cloud Computing.

## ✨ Features

- **AI-Powered Chat Interface**: Interactive chat experience that answers questions about my background, skills, and projects
- **Modern UI/UX**: Beautiful, responsive design built with Tailwind CSS and Framer Motion
- **Real-time Responses**: Instant AI responses to visitor questions
- **Professional Showcase**: Comprehensive display of my skills, projects, and experience
- **Mobile Optimized**: Fully responsive design for all devices

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **AI Integration**: OpenAI GPT-4, AI SDK
- **UI Components**: Radix UI, Custom Components
- **Deployment**: Vercel (recommended)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Hemanth1101/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Add your OpenAI API key:
   ```env
   OPENAI_API_KEY=your_api_key_here
   ```

4. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# OpenAI API Key for AI chat functionality
OPENAI_API_KEY=your_openai_api_key_here

# Optional: Customize the portfolio
NEXT_PUBLIC_PORTFOLIO_TITLE="AI & Data Science Portfolio"
NEXT_PUBLIC_PORTFOLIO_NAME="Hemanth Reddy"
```

### Customization

The portfolio is designed to be easily customizable:

- **Personal Information**: Update `src/app/api/chat/tools/` files with your details
- **Styling**: Modify Tailwind classes in components
- **Content**: Update the AI chat tools with your information
- **Assets**: Replace images and logos in the `public/` folder

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── api/               # API routes for AI chat
│   │   │   └── chat/         # Chat API and tools
│   │   ├── chat/             # Chat page
│   │   └── page.tsx          # Landing page
│   ├── components/            # React components
│   │   ├── chat/             # Chat-related components
│   │   ├── ui/               # UI components
│   │   └── ...               # Other components
│   └── lib/                  # Utility functions
├── public/                    # Static assets
├── package.json               # Dependencies and scripts
└── README.md                  # This file
```

## 🎯 AI Chat Tools

The portfolio includes several AI-powered tools that provide information about me:

- **getPresentation**: Personal introduction and background
- **getProjects**: Portfolio of projects and work experience
- **getSkills**: Technical and soft skills
- **getContact**: Contact information and professional links
- **getResume**: Comprehensive resume summary
- **getSport**: Interests, achievements, and driving forces
- **getCrazy**: Personality, hobbies, and unique experiences
- **getInternship**: Current job search status and career goals

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial portfolio setup"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Connect your GitHub repository
   - Add environment variables
   - Deploy automatically

### Other Platforms

The portfolio can be deployed on any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Self-hosted servers

## 🎨 Customization Guide

### Updating Personal Information

1. **Edit Chat Tools**: Update the content in `src/app/api/chat/tools/`
2. **Modify Landing Page**: Update `src/app/page.tsx` with your details
3. **Change System Prompt**: Update `src/app/api/chat/prompt.ts`
4. **Replace Assets**: Update images and logos in the `public/` folder

### Styling Changes

- **Colors**: Modify Tailwind CSS classes
- **Layout**: Adjust component structure
- **Animations**: Customize Framer Motion animations
- **Typography**: Update font styles and sizes

## 🔒 Security

- **API Keys**: Never commit API keys to version control
- **Environment Variables**: Use `.env.local` for sensitive data
- **Rate Limiting**: Consider implementing rate limiting for the chat API
- **Input Validation**: The AI chat includes input validation

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

This portfolio is designed for personal use, but contributions are welcome:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Animated with [Framer Motion](https://www.framer.com/motion/)
- AI powered by [OpenAI](https://openai.com/)

## 📞 Contact

- **LinkedIn**: [Hemanth Reddy](https://www.linkedin.com/in/hemanth-reddy-1101/)
- **GitHub**: [Hemanth1101](https://github.com/Hemanth1101)
- **Portfolio**: [AI & Data Science Portfolio](https://github.com/Hemanth1101/portfolio)

---

**Ready to build your own AI-powered portfolio?** This template provides everything you need to create a professional, interactive showcase of your skills and experience. Feel free to customize it to match your unique style and professional goals! 🚀
