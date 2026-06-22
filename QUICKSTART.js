#!/usr/bin/env node

/**
 * QUICK START - Portfolio Customization Checklist
 * 
 * Follow these steps to customize your 3D portfolio with your personal details
 */

// ============================================
// STEP 1: Update Personal Information
// ============================================
// File: src/data/portfolioData.ts
// 
// Replace these details:
// - portfolioData.personalInfo.name = "Your Full Name"
// - portfolioData.personalInfo.title = "Your Job Title"
// - portfolioData.personalInfo.email = "your.email@example.com"
// - portfolioData.personalInfo.phone = "+1 (555) YOUR-PHONE"
// - portfolioData.personalInfo.location = "City, State, Country"
// - portfolioData.personalInfo.bio = "Your professional bio (2-3 sentences)"

// ============================================
// STEP 2: Update About Section
// ============================================
// File: src/data/portfolioData.ts > about object
//
// Replace:
// - description: Your about section text
// - highlights: Array of 4-5 key highlights about you

// ============================================
// STEP 3: Add Your Skills
// ============================================
// File: src/data/portfolioData.ts > skills object
//
// Update technical skills with categories:
// - Languages: Your programming languages
// - Tools & Platforms: Your tools (Tableau, Power BI, SQL Server, etc.)
// - Databases: Your database experience
// - Data Science: Your data science skills
//
// Update soft skills array

// ============================================
// STEP 4: Add Your Work Experience
// ============================================
// File: src/data/portfolioData.ts > experience array
//
// For each job, provide:
// - title: Job title
// - company: Company name
// - duration: "YYYY - YYYY" or "YYYY - Present"
// - description: What you did
// - achievements: Array of accomplishments with metrics

// ============================================
// STEP 5: Add Your Projects
// ============================================
// File: src/data/portfolioData.ts > projects array
//
// For each project:
// - title: Project name
// - description: What the project does
// - image: Path to project image in public/images/
// - technologies: Array of tech used
// - link: URL to project (GitHub, live site, etc.)
// - highlights: Key achievements or features

// ============================================
// STEP 6: Update Education
// ============================================
// File: src/data/portfolioData.ts > education array
//
// For each education:
// - degree: Your degree
// - institution: University/School name
// - year: Graduation year
// - grade: GPA or honors (optional)

// ============================================
// STEP 7: Add Certifications
// ============================================
// File: src/data/portfolioData.ts > certifications array
//
// For each certification:
// - title: Certification name
// - issuer: Organization that issued it
// - year: Year obtained

// ============================================
// STEP 8: Update Social Links
// ============================================
// File: src/data/portfolioData.ts > socialLinks object
//
// Add your:
// - GitHub profile URL
// - LinkedIn profile URL
// - Twitter/X profile URL (optional)
// - Portfolio website URL (optional)

// ============================================
// STEP 9: Add Project Images
// ============================================
// 
// 1. Create 3 project screenshot images
// 2. Name them: project1.jpg, project2.jpg, project3.jpg
// 3. Place in: public/images/ folder
// 4. Recommended size: 800x600px
// 5. File size: <500KB each

// ============================================
// STEP 10: Customize Tech Stack Display
// ============================================
// File: src/components/TechStack.tsx
//
// The tech stack shows as 3D floating spheres.
// To customize:
// 1. Add your tech logos to public/images/
// 2. Update the imageUrls array in TechStack.tsx
// 3. Match the number of images to the sphere count

// ============================================
// STEP 11: Customize Colors & Fonts
// ============================================
// Files: src/components/styles/*.css
//
// Modify these for your brand:
// - Colors in CSS files
// - Font families in index.css
// - Button styles
// - Theme colors

// ============================================
// STEP 12: Test Locally
// ============================================
// 
// 1. In terminal, run: npm run dev
// 2. Open: http://localhost:5173
// 3. Verify all sections display correctly
// 4. Test on different screen sizes (responsive design)
// 5. Test 3D animations (scroll to see effects)

// ============================================
// STEP 13: Build & Deploy
// ============================================
//
// When ready to deploy:
// 1. Run: npm run build
// 2. Wait for build to complete
// 3. Deploy 'dist' folder to:
//    - Netlify (recommended)
//    - Vercel
//    - GitHub Pages
//    - Your own server

// ============================================
// CHECKLIST
// ============================================
//
// Use this checklist to track your progress:
//
// [ ] Updated personal information
// [ ] Updated about section with your bio
// [ ] Added your technical skills
// [ ] Added your soft skills
// [ ] Added work experience (3+ jobs)
// [ ] Added projects (3+ projects)
// [ ] Added education details
// [ ] Added certifications
// [ ] Updated social links
// [ ] Added project images
// [ ] Customized tech stack
// [ ] Tested locally (npm run dev)
// [ ] Built production version (npm run build)
// [ ] Deployed to hosting platform
// [ ] Verified website works on mobile
// [ ] Tested all interactive elements

// ============================================
// IMPORTANT FILES TO EDIT
// ============================================
//
// Primary customization file:
// 📄 src/data/portfolioData.ts  <- START HERE!
//
// Component customization:
// 📝 src/components/About.tsx (already updated)
// 📝 src/components/Career.tsx (already updated)
// 📝 src/components/Contact.tsx (already updated)
// 📝 src/components/Landing.tsx (already updated)
// 📝 src/components/Work.tsx (already updated)
// 📝 src/components/TechStack.tsx (needs manual image updates)
//
// Styling:
// 🎨 src/components/styles/*.css (for custom branding)
// 🎨 src/index.css (for global styles)
//
// Images:
// 🖼️  public/images/ (place your project images here)

// ============================================
// TIPS & BEST PRACTICES
// ============================================
//
// 1. Keep descriptions concise and impactful
// 2. Use metrics in achievements (40% improvement, $500K savings, etc.)
// 3. Optimize images before uploading (use TinyPNG or similar)
// 4. Test on mobile devices
// 5. Keep social links up to date
// 6. Add keywords from your industry for SEO
// 7. Update regularly with new projects and skills
// 8. Include links to live projects when possible

// ============================================
// NEED HELP?
// ============================================
//
// 1. Check CUSTOMIZATION_GUIDE.md in this folder
// 2. View the reference repository:
//    https://github.com/akashrmalhotra/3d-portfolio
// 3. React Three Fiber docs:
//    https://docs.pmnd.rs/react-three-fiber/
// 4. GSAP documentation:
//    https://gsap.com/docs/v3/

console.log("🎉 Welcome to your 3D Portfolio!");
console.log("📄 Start editing: src/data/portfolioData.ts");
console.log("🚀 Run 'npm run dev' to see changes in real-time");
console.log("📚 Check CUSTOMIZATION_GUIDE.md for detailed instructions");
