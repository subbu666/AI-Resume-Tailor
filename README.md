# AI Resume Tailor - Smart Resume Enhancer

A stunning, production-ready web application that uses AI to transform resumes into ATS-optimized masterpieces. Built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Beautiful UI**: Luxury gradients, glassmorphism, and neumorphism design
- **AI-Powered Enhancement**: Leverages OpenAI to rewrite resume content professionally
- **ATS Optimization**: Improves keyword density and formatting for applicant tracking systems
- **Role-Specific Tailoring**: Customizes content for different job roles
- **Dark/Light Mode**: Smooth animated theme switching
- **Instant Results**: Fast AI processing with real-time feedback
- **Copy & Download**: Easy export options for enhanced resumes
- **Confetti Celebrations**: Delightful success animations
- **Fully Responsive**: Perfect on mobile, tablet, and desktop

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API Key

Create a `.env` file in the root directory:

```bash
VITE_OPENAI_API_KEY=your_openai_api_key_here
```

Get your OpenAI API key from: https://platform.openai.com/api-keys

### 3. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add your `VITE_OPENAI_API_KEY` environment variable in Vercel settings
4. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository in Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add `VITE_OPENAI_API_KEY` in environment variables
6. Deploy!

## Technology Stack

- **React 18**: Modern UI framework
- **TypeScript**: Type-safe development
- **Vite**: Lightning-fast build tool
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Premium animations
- **Lucide React**: Beautiful icons
- **OpenAI API**: AI-powered resume enhancement

## Project Structure

```
src/
├── components/
│   ├── HomePage.tsx          # Landing page with hero section
│   ├── ResumeOptimizer.tsx   # Main resume enhancement interface
│   ├── GradientBlob.tsx      # Animated background gradients
│   ├── MagneticButton.tsx    # Interactive magnetic button
│   └── ConfettiExplosion.tsx # Success celebration effect
├── App.tsx                   # Main app component
├── main.tsx                  # App entry point
└── index.css                 # Global styles
```

## Customization

### Change Color Scheme

Edit the gradient colors in the components:
- Purple to Pink: `from-purple-600 via-pink-500 to-cyan-500`
- Adjust in `HomePage.tsx` and `ResumeOptimizer.tsx`

### Modify Job Roles

Update the `jobRoles` array in `ResumeOptimizer.tsx`:

```typescript
const jobRoles = [
  { value: 'your_role', label: 'Your Role', icon: YourIcon },
  // Add more roles...
];
```

### Adjust AI Prompt

Modify the system prompt in `ResumeOptimizer.tsx` to change how the AI rewrites resumes.

## Features Breakdown

### Home Page
- Cinematic hero section with animated gradients
- Feature cards with hover effects
- Before/after resume preview
- Dark mode toggle

### Resume Optimizer
- Text area for resume input
- Job role selection with icons
- AI enhancement button with loading states
- Side-by-side comparison view
- Copy to clipboard and download functionality
- Error handling and validation

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

MIT License - feel free to use this for your portfolio or commercial projects!

## Credits

Built with love using modern web technologies. Designed to impress.

---

**Made by AI • Powered by OpenAI • Styled with Passion**
