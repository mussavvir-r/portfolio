<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Portfolio Website Project

### Project Overview
A modern, responsive portfolio website built with Next.js 15+, TypeScript, and Tailwind CSS. The site features a complete portfolio showcase with sections for hero, about, projects, skills, and contact information with dark mode support.

### Project Structure
```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main portfolio page
│   └── globals.css         # Global styles
└── components/
    ├── Header.tsx          # Navigation header
    ├── Hero.tsx            # Hero section
    ├── About.tsx           # About section
    ├── Projects.tsx        # Featured projects showcase
    ├── Skills.tsx          # Skills and expertise
    ├── Contact.tsx         # Contact/footer section
    └── Footer.tsx          # Footer
```

### Features
- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Dark mode support built-in
- ✅ Multiple portfolio sections (Hero, About, Projects, Skills, Contact)
- ✅ TypeScript for type safety
- ✅ Tailwind CSS for styling
- ✅ Server-side rendering with Next.js App Router
- ✅ SEO optimized with metadata

### Available Commands
- `npm run dev` - Start development server (port 3000)
- `npm run build` - Create production build
- `npm run start` - Run production server
- `npm run lint` - Run ESLint checks

### Customization Guide
To personalize the portfolio:
1. **Header/Navigation**: Edit `src/components/Header.tsx` to add/remove nav links
2. **Hero Section**: Update title and description in `src/components/Hero.tsx`
3. **About Section**: Modify content in `src/components/About.tsx`
4. **Projects**: Update the `projects` array in `src/components/Projects.tsx`
5. **Skills**: Update the `skillCategories` array in `src/components/Skills.tsx`
6. **Contact**: Edit email, links, and social media in `src/components/Contact.tsx`

### Color Scheme
- Light mode: Black text on white/zinc backgrounds
- Dark mode: White text on black/zinc backgrounds
- Tailwind CSS classes: `bg-white`, `dark:bg-black`, `text-zinc-*`, etc.

### Technology Stack
- **Framework**: Next.js 15.2.4
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Linting**: ESLint
- **Fonts**: Geist (sans and mono)
- **Deployment**: Ready for Vercel
