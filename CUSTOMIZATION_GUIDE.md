# 3D Data Analyst Portfolio - Setup & Customization Guide

## 📋 Project Overview

This is a modern 3D portfolio website built with React, TypeScript, Three.js, and GSAP animations. It's customized for Tausif Ansari, a Data Analyst.

## 📁 Project Structure

```
tausif-portfolio/
├── src/
│   ├── components/          # React components
│   │   ├── About.tsx       # About section
│   │   ├── Career.tsx      # Experience/Career timeline
│   │   ├── Contact.tsx     # Contact information
│   │   ├── Landing.tsx     # Hero/Landing section
│   │   ├── TechStack.tsx   # 3D tech stack display
│   │   ├── Work.tsx        # Projects carousel
│   │   ├── Navbar.tsx      # Navigation
│   │   └── styles/         # Component CSS files
│   ├── data/
│   │   ├── portfolioData.ts # ⭐ Main configuration file
│   │   └── boneData.ts      # 3D model data
│   └── App.tsx
├── public/                  # Static assets
│   └── images/             # Project & tech stack images
├── package.json            # Dependencies
└── vite.config.ts         # Vite configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

1. Navigate to the project folder:
   ```bash
   cd D:\New Portfolio\tausif-portfolio
   ```

2. Dependencies are already installed. To start the dev server:
   ```bash
   npm run dev
   ```

3. Open your browser to `http://localhost:5173`

## ✏️ Customization Guide

### Step 1: Update Portfolio Data

The main configuration file is located at:
```
src/data/portfolioData.ts
```

This file contains ALL the information displayed on your portfolio:
- Personal information (name, email, title)
- About section
- Skills
- Work experience
- Projects
- Education
- Certifications
- Social links
- Contact information

**How to update:**
1. Open `src/data/portfolioData.ts`
2. Replace the sample data with your actual information
3. The components automatically fetch and display this data

### Step 2: Update Personal Information

Edit the `personalInfo` object:
```typescript
personalInfo: {
  name: "Tausif Ansari",          // Your full name
  title: "Data Analyst",           // Your professional title
  email: "your@email.com",
  phone: "+1 (555) 123-4567",
  location: "City, State",
  bio: "Your professional bio...",
}
```

### Step 3: Update Skills

Edit the `skills` object with your technical and soft skills:
```typescript
skills: {
  technical: [
    { category: "Languages", items: ["Python", "SQL", "R", "JavaScript"] },
    { category: "Tools & Platforms", items: ["Tableau", "Power BI", ...] },
    // Add more categories as needed
  ],
  soft: ["Communication", "Problem Solving", ...]
}
```

### Step 4: Update Work Experience

Replace the `experience` array with your job history:
```typescript
experience: [
  {
    id: 1,
    title: "Senior Data Analyst",
    company: "Your Company",
    duration: "2022 - Present",
    description: "What you did...",
    achievements: [
      "Achievement 1",
      "Achievement 2",
    ]
  },
  // Add more jobs
]
```

### Step 5: Update Projects

Replace the `projects` array with your portfolio projects:
```typescript
projects: [
  {
    id: 1,
    title: "Project Name",
    description: "Project description",
    image: "/images/project1.jpg",
    technologies: ["Tech1", "Tech2"],
    link: "https://github.com/your-project",
    highlights: ["Highlight 1", "Highlight 2"]
  },
  // Add more projects
]
```

### Step 6: Add Project Images

1. Create or prepare images for your projects (recommended: 800x600px)
2. Place them in the `public/images/` folder
3. Update the `image` path in the projects array

### Step 7: Update Social Links

Edit the `socialLinks` object:
```typescript
socialLinks: {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  twitter: "https://twitter.com/yourusername",
  portfolio: "https://yourportfolio.com",
}
```

### Step 8: Update Tech Stack

To customize the 3D tech stack display:
1. Prepare tech logo images (PNG, SVG, or WebP)
2. Place them in `public/images/`
3. Update the image URLs in `src/components/TechStack.tsx`

Replace the `imageUrls` array:
```typescript
const imageUrls = [
  "/images/python.webp",
  "/images/sql.webp",
  "/images/tableau.webp",
  // Add your tech logos
];
```

## 🎨 Styling

Component-specific styles are in `src/components/styles/`:
- `About.css`
- `Career.css`
- `Contact.css`
- `Landing.css`
- `TechStack.css`
- `Work.css`
- And more...

To customize colors, fonts, and layouts, edit these CSS files.

## 🛠️ Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run linting
npm run lint
```

## 📦 Tech Stack

### Core
- React 18
- TypeScript
- Vite

### 3D & Animation
- Three.js
- React Three Fiber
- GSAP (GreenSock Animation Platform)
- React Three Postprocessing

### UI Components
- React Icons
- React Fast Marquee
- Vercel Analytics

## 🚀 Deployment

### Build Production Version
```bash
npm run build
```

This creates a `dist/` folder with optimized production files.

### Deploy Options

1. **Netlify** (Recommended)
   - Connect your GitHub repo
   - Set build command: `npm run build`
   - Set publish directory: `dist`

2. **Vercel**
   - Import project from GitHub
   - Vercel auto-detects Vite setup
   - Deploy with zero config

3. **GitHub Pages**
   - Build locally: `npm run build`
   - Push `dist` folder to `gh-pages` branch

4. **Traditional Hosting**
   - Upload `dist` folder contents to your server

## 🔧 Troubleshooting

### Blank Screen
- Check browser console for errors
- Ensure all dependencies are installed: `npm install`

### 3D Performance Issues
- Reduce sphere count in `TechStack.tsx`
- Disable postprocessing effects
- Test on different browsers

### Styles Not Applied
- Clear browser cache (Ctrl+Shift+Delete)
- Ensure CSS file paths are correct
- Check for CSS conflicts

### Build Errors
- Clear node_modules: `rm -r node_modules`
- Reinstall: `npm install`
- Check Node.js version: `node --version`

## 📝 Components Reference

### Landing.tsx
Hero section with your name and title. Customized via `portfolioData.personalInfo.name` and profession.

### About.tsx
About section with bio and highlights. Uses `portfolioData.about`.

### Career.tsx
Timeline of work experience. Uses `portfolioData.experience`.

### Work.tsx
Project carousel. Uses `portfolioData.projects`.

### TechStack.tsx
3D interactive tech stack display. Uses hardcoded tech logos (needs manual update).

### Contact.tsx
Contact information and social links. Uses `portfolioData`.

### Navbar.tsx
Navigation with smooth scrolling via GSAP.

## 🎯 Performance Tips

1. **Optimize Images**: Compress images to <500KB
2. **Use WebP**: Convert images to WebP format for better compression
3. **Lazy Loading**: Images load on demand
4. **Code Splitting**: Vite handles this automatically

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the reference repository: https://github.com/akashrmalhotra/3d-portfolio
3. Check React Three Fiber docs: https://docs.pmnd.rs/react-three-fiber/

## 📜 License

MIT License - Feel free to use this portfolio template

---

**Next Steps:**
1. ✅ Update `src/data/portfolioData.ts` with your information
2. 📷 Add your project images to `public/images/`
3. 🎨 Customize colors and fonts in CSS files
4. 🚀 Deploy to your preferred hosting platform

Happy building! 🎉
