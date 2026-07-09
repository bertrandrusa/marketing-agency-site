# Bertrand Rusanganwa - Premium Digital Agency Website

A modern, luxury-themed digital agency website built with React + Vite + Tailwind CSS. Clean, professional, and ready to deploy.

## Features

✨ **Luxury Design**
- Dark graphite theme with gold accents
- Premium color palette and typography
- Smooth animations and interactions

📱 **Fully Responsive**
- Mobile-first design
- Works perfectly on all devices
- Touch-friendly navigation

⚡ **Fast & Optimized**
- Built with Vite (lightning-fast builds)
- Optimized for performance
- SEO-friendly structure

🎨 **Easy to Customize**
- Tailwind CSS for colors and styles
- Simple component structure
- Easy to edit copy and content

🚀 **Ready to Deploy**
- GitHub Pages (free)
- Vercel (recommended)
- Netlify
- Any static host

## Tech Stack

- **Frontend:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS + Custom CSS
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Space Grotesk, Inter)

## Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/marketing-agency-site.git
cd marketing-agency-site
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The site will open at `http://localhost:3000`

## Customization Guide

### 1. Update Your Information

**src/components/Navigation.jsx**
- Change the logo text from "BERTRAND" to your agency name

**src/components/About.jsx**
- Update the about section with your bio
- Change the stats (years of experience, projects, etc.)
- Edit the personal quote

**src/components/Contact.jsx**
- Update email: `contact@bertranddigital.com`
- Update LinkedIn: `https://linkedin.com/in/bertrand-rusanganwa`
- Update GitHub: `https://github.com/bertrandrusanganwa`
- Update location: `Mishawaka, Indiana`

**src/components/Footer.jsx**
- Update social media links
- Adjust footer navigation if needed

### 2. Change Colors

All colors are defined in `tailwind.config.js`. Update the `brand` colors:

```js
// tailwind.config.js
theme: {
  extend: {
    colors: {
      brand: {
        bg: '#0F0F0F',              // Main background
        bgSecondary: '#161616',     // Alt background
        card: '#1D1D1D',            // Card background
        text: '#F5F2EA',            // Main text
        textMuted: '#B8B8B8',       // Secondary text
        textFaint: '#7A7A7A',       // Faint text
        gold: '#A89968',            // Primary accent
        champagne: '#D6C9A3',       // Secondary accent
        silver: '#C8C8C8',          // Tertiary accent
      },
    },
  },
}
```

### 3. Update Services

Edit **src/components/Services.jsx**:
- Update service titles and descriptions
- Add/remove services as needed
- Change icons from lucide-react if desired

### 4. Customize the Process

Edit **src/components/Process.jsx**:
- Change step titles and descriptions
- Modify the 5-step process to match your workflow
- Update icons

### 5. Add Real Projects

Edit **src/components/Work.jsx**:
- Replace "Concept" projects with real work
- Update project images (add image URLs)
- Change descriptions to match actual projects

### 6. Update Hero Copy

Edit **src/components/Hero.jsx**:
- Change the eyebrow text
- Update the main headline
- Modify the subheadline
- Edit CTA button text

### 7. SEO Settings

Edit **index.html**:
```html
<title>Your Title Here</title>
<meta name="description" content="Your description" />
<meta property="og:title" content="Your OG Title" />
<meta property="og:description" content="Your OG Description" />
<meta property="og:image" content="https://yoursite.com/og-image.png" />
```

## Contact Form Setup

The contact form currently logs to the console. To make it actually send emails, you have several options:

### Option 1: Formspree (Easiest)
1. Go to [formspree.io](https://formspree.io)
2. Create a new form
3. Get your form ID
4. Update the form submission in `src/components/Contact.jsx`

### Option 2: Netlify Forms
1. Deploy to Netlify (see below)
2. Add `netlify` attribute to the form
3. Netlify will handle email submissions automatically

### Option 3: Custom Backend
Set up a simple Node/Express backend to handle form submissions.

## Deployment

### Option 1: Vercel (Recommended - 2 minutes)

1. **Push code to GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Click "Deploy"
   - Done! Auto-deploys on every push

3. **Add custom domain**
   - In Vercel dashboard → Settings → Domains
   - Add your custom domain

### Option 2: Netlify (2 minutes)

1. **Push code to GitHub**

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Select your GitHub repo
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy"

3. **Connect custom domain**
   - In Netlify dashboard → Site Settings → Domain Management

### Option 3: GitHub Pages

1. **Update vite.config.js**
```js
export default defineConfig({
  base: '/', // or '/repo-name/' if not at root domain
})
```

2. **Build and deploy**
```bash
npm run build
git add dist -f
git commit -m "Deploy"
git subtree push --prefix dist origin gh-pages
```

3. **Enable GitHub Pages**
   - Go to repo Settings → Pages
   - Select `gh-pages` branch
   - Done!

## File Structure

```
marketing-agency-site/
├── src/
│   ├── components/           # React components
│   │   ├── Navigation.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Why.jsx
│   │   ├── Process.jsx
│   │   ├── Work.jsx
│   │   ├── CTA.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML entry point
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite configuration
├── package.json
├── README.md
└── .gitignore
```

## Performance Tips

- **Images:** Compress and optimize before uploading
- **Fonts:** Already using Google Fonts (no local font files needed)
- **Build:** Run `npm run build` to create optimized production build
- **Analytics:** Add Google Analytics to index.html

## SEO Checklist

- [ ] Update meta title and description in index.html
- [ ] Update OG tags for social sharing
- [ ] Add your real logo/favicon to `public/`
- [ ] Write compelling service descriptions
- [ ] Add real project case studies
- [ ] Ensure all links work
- [ ] Test mobile responsiveness
- [ ] Compress images for web
- [ ] Check page load speed
- [ ] Submit sitemap to Google Search Console

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

**Port 3000 already in use?**
```bash
npm run dev -- --port 3001
```

**Build failing?**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Styles not updating?**
- Clear browser cache
- Restart dev server
- Check Tailwind config

## License

MIT - Use freely for commercial and personal projects.

## Support

Questions? Contact:
- 📧 Email: contact@bertranddigital.com
- 💼 LinkedIn: [Your Profile]
- 🐙 GitHub: [Your Profile]

---

**Built with ❤️ by Bertrand Rusanganwa**

Last updated: 2024
