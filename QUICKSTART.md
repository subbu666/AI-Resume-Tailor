# Quick Start Guide

Get your AI Resume Tailor running in 3 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Get Your OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Create an account or sign in
3. Click "Create new secret key"
4. Copy the key (starts with `sk-`)

## Step 3: Set Up Environment

Create a `.env` file in the root directory:

```bash
VITE_OPENAI_API_KEY=sk-your-actual-key-here
```

## Step 4: Start Development

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## That's It!

You now have a fully functional AI Resume Tailor running locally.

### Try It Out:

1. Click "Start Enhancing Resume"
2. Paste any resume text (or write a quick description of your experience)
3. Select a job role
4. Click "Enhance My Resume"
5. Watch the AI magic happen!

### Toggle Dark Mode:

Click the moon/sun icon in the top-right corner.

### Copy or Download:

After enhancement, use the copy or download buttons in the top-right of the result panel.

---

## Deploy to Production

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add your API key in the Vercel dashboard under Settings > Environment Variables
```

### Or use the Vercel website:
1. Push to GitHub
2. Import in Vercel
3. Add environment variable
4. Deploy!

---

**Need Help?** Check README.md for detailed documentation.

**Want to Customize?** See FEATURES.md for design details.
