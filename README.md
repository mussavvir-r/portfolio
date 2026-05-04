# My Portfolio Website

A modern, fully responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm run start
```

## 📋 Features

- **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- **Dark Mode** - Built-in dark mode support
- **SEO Optimized** - Proper metadata and semantic HTML
- **TypeScript** - Full type safety throughout
- **Modern Stack** - Latest Next.js with App Router
- **Multiple Sections**:
  - Hero section with call-to-action buttons
  - About section with experience highlights
  - Featured projects showcase
  - Skills and expertise categorized
  - Contact section with social links

## 🎨 Customization

### Update Personal Information
1. Modify the hero title and description in `src/components/Hero.tsx`
2. Update the about content in `src/components/About.tsx`
3. Add your contact email in `src/components/Contact.tsx`

### Add Your Projects
Edit the `projects` array in `src/components/Projects.tsx`:
```typescript
const projects = [
  {
    id: 1,
    title: "Your Project Title",
    description: "Project description",
    tags: ["Technology1", "Technology2"],
    link: "https://project-link.com",
  },
  // Add more projects
];
```

### Update Skills
Modify the `skillCategories` array in `src/components/Skills.tsx`:
```typescript
const skillCategories = [
  {
    category: "Category Name",
    skills: ["Skill1", "Skill2", "Skill3"],
  },
  // Add more categories
];
```

### Add Social Links
Update the contact links in `src/components/Contact.tsx`:
- Email link
- LinkedIn profile
- GitHub profile
- Portfolio link

## 📂 Project Structure

```
.
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Main page
│   │   └── globals.css          # Global styles
│   └── components/              # Reusable components
│       ├── Header.tsx
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Projects.tsx
│       ├── Skills.tsx
│       ├── Contact.tsx
│       └── Footer.tsx
├── public/                       # Static assets
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15.2.4
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Linting**: ESLint
- **Font**: Geist (Google Fonts)

## 🌐 Deployment

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Connect your GitHub repo to Vercel
3. Vercel will automatically deploy on every push

### Other Deployment Options
- **Netlify**: Connect your GitHub repo and set build command to `npm run build`
- **Self-hosted**: Run `npm run build && npm run start`

## 📝 Environment Variables

Currently, no environment variables are required. Add any API keys or configuration variables in a `.env.local` file if needed.

## 🤝 Contributing

Feel free to fork this template and customize it for your own portfolio!

## 📄 License

This project is open source and available for personal use.

---

**Happy Coding!** 🎉

For more information, check out the [Next.js documentation](https://nextjs.org/docs).

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
