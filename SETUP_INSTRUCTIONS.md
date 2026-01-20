# Portfolio Website Setup & Deployment Guide

## ✅ What's Been Updated

### 1. **Personal Information Updated**
   - Hero section now displays "Hi, I'm Manojkumar 👋"
   - Updated tagline: "Data Analyst & Business Intelligence Expert"
   - All social links point to your actual profiles

### 2. **Contact Information**
   - Email: manojkumareragaraju@gmail.com
   - LinkedIn: https://www.linkedin.com/in/eragaraju-manojkumar-82b22b389/
   - GitHub: https://github.com/eragarajumanojkumar

### 3. **Real Projects Added**
   - ✅ Customer Data Analysis
   - ✅ Customer Segmentation 
   - ✅ IMDb Dataset Analysis
   - All with direct links to your GitHub repositories

### 4. **Profile Photo Section**
   - New dedicated section after Hero
   - Professional layout with placeholder for your photo
   - Quick links to all your profiles
   - Instructions for adding your photo

### 5. **Enhanced Metadata**
   - Updated page title with your name
   - Better SEO descriptions
   - Open Graph tags for social sharing
   - Author information

### 6. **Deployment Ready**
   - `vercel.json` - Vercel configuration
   - `netlify.toml` - Netlify configuration
   - `.github/workflows/deploy.yml` - GitHub Actions CI/CD
   - Comprehensive deployment guide

---

## 📸 Adding Your Profile Photo

### Quick Steps:

1. **Prepare Your Photo:**
   - Size: 500x500px or larger (square format works best)
   - Format: JPG or PNG
   - Keep it professional (headshot or professional attire)

2. **Add to Portfolio:**
   ```bash
   # Copy your photo to public directory
   cp your-photo.jpg Portfolio/public/profile.jpg
   ```

3. **Update Component:**
   Open `src/components/ProfilePhoto.tsx` and replace the placeholder section:

   Replace this:
   ```tsx
   <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700">
     {/* Placeholder - Users should replace this with an actual image */}
     <div className="flex flex-col items-center justify-center space-y-4">
       <div className="p-6 bg-blue-100 dark:bg-blue-900/30 rounded-full">
         <User className="w-24 h-24 text-blue-600 dark:text-blue-400" />
       </div>
       <p className="text-sm text-slate-600 dark:text-slate-400 text-center px-4">
         Add your profile photo here
       </p>
     </div>
   </div>
   ```

   With this:
   ```tsx
   <img 
     src="/profile.jpg" 
     alt="Manojkumar Eragaraju" 
     className="w-full h-full object-cover"
   />
   ```

4. **Test Locally:**
   ```bash
   npm run dev
   # Visit http://localhost:5173 and check the profile section
   ```

---

## 🚀 Deployment Instructions

### **Recommended: Vercel** (Best for React portfolios)

#### Method 1: Connect GitHub (Easiest)
1. Go to https://vercel.com
2. Click "Create New Project"
3. Select "Import Git Repository"
4. Paste your GitHub repo URL
5. Vercel auto-detects Vite settings
6. Click "Deploy"
7. **Your site is live!** (URL provided instantly)

#### Method 2: CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from project directory
cd Portfolio
vercel

# Follow prompts to authorize and deploy
```

#### Features:
- ✅ Automatic deployments on every GitHub push
- ✅ Free tier includes: 100GB bandwidth, unlimited projects
- ✅ Custom domain support
- ✅ Automatic HTTPS
- ✅ Preview URLs for every commit

---

### **Alternative: Netlify** (Easy, drag-and-drop)

1. Go to https://netlify.com
2. Sign up with GitHub account
3. Click "Add new site" → "Import an existing project"
4. Select your Portfolio repository
5. Build settings auto-detect (no changes needed)
6. Click "Deploy site"
7. **Site is live!**

#### Custom Domain:
- Site Settings → Domain Management → Add domain
- Update DNS records at your domain registrar

---

### **Alternative: GitHub Pages** (Free, integrated)

1. Push to GitHub
2. Go to Repository Settings → Pages
3. Under "Build and deployment"
4. Select Branch: `main` or `master`
5. Select Folder: `/root`
6. Click Save
7. **Site is live at:** `https://yourusername.github.io/portfolio`

---

### **Alternative: Railway** 

1. Go to https://railway.app
2. "New Project" → "Deploy from GitHub"
3. Select your repository
4. Add Build Command: `npm run build`
5. Add Start Command: Not needed (static)
6. Deploy
7. Get your live URL

---

### **Alternative: Render**

1. Go to https://render.com
2. "New" → "Static Site"
3. Connect GitHub repository
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Create Static Site
7. **Deployed!**

---

## 🔧 Pre-Deployment Checklist

Before deploying, verify:

```
✅ Profile photo added to public/profile.jpg
✅ All social links tested and working
✅ Hero section displays correctly
✅ Projects section shows your 3 GitHub projects
✅ Dark mode toggle works
✅ No broken links
✅ Contact form email is correct
✅ Mobile responsive (test on phone)
✅ npm run build completes without errors
✅ npm run dev works locally
```

---

## 📁 File Structure

```
Portfolio/
├── public/                 # Static assets
│   ├── profile.jpg        # ADD YOUR PHOTO HERE
│   └── .gitkeep
├── src/
│   ├── components/
│   │   ├── Hero.tsx          # ✅ Updated with your name
│   │   ├── ProfilePhoto.tsx  # ✅ NEW - Add photo here
│   │   ├── About.tsx         # ✅ Updated with your info
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx      # ✅ Updated with your repos
│   │   ├── Experience.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx       # ✅ Updated with your links
│   │   └── ThemeToggle.tsx
│   ├── context/
│   │   └── ThemeContext.tsx
│   ├── App.tsx             # ✅ Updated with ProfilePhoto
│   ├── main.tsx
│   ├── index.css
│   └── vite-env.d.ts
├── index.html              # ✅ Updated metadata
├── package.json            # ✅ Updated with your info
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── vercel.json             # ✅ NEW - Vercel config
├── netlify.toml            # ✅ NEW - Netlify config
├── DEPLOYMENT_GUIDE.md     # Detailed deployment guide
├── README.md               # ✅ Updated with your info
└── .github/
    └── workflows/
        └── deploy.yml      # ✅ NEW - GitHub Actions
```

---

## 🎯 Next Steps

### Immediate (Do these now):
1. Add your profile photo to `public/profile.jpg`
2. Run `npm run dev` to test locally
3. Choose a deployment platform
4. Deploy! (Takes 2-5 minutes)

### After Deployment:
1. Test all links on live site
2. Share with recruiters/network
3. Keep projects and experience updated
4. Monitor analytics (optional)

---

## 💬 Customization Examples

### Want to update project descriptions?
Edit `src/components/Projects.tsx` → modify the `projects` array

### Want to change skills?
Edit `src/components/Skills.tsx` → modify the `skills` array

### Want to change colors?
Edit `tailwind.config.js` → modify theme colors

### Want to add a new section?
Create new file in `src/components/` and import in `src/App.tsx`

---

## 🔐 Important Notes

1. **Never commit secrets**: Keep sensitive info out of code
2. **Always use HTTPS**: All platforms provide it by default
3. **Keep updated**: Check for dependency updates regularly
   ```bash
   npm update
   npm audit  # Check for vulnerabilities
   ```

4. **Resume PDF**: Add to `public/resume.pdf` if needed

---

## 📊 What Recruiters Will See

When recruiters visit your deployed portfolio:

✅ Professional hero section with your name  
✅ Beautiful profile photo  
✅ Clear overview of your skills  
✅ 3 real GitHub projects with descriptions  
✅ Easy access to contact info  
✅ LinkedIn and GitHub profiles linked  
✅ Responsive design on mobile/tablet  
✅ Dark mode option  
✅ Professional branding  

---

## 🆘 Common Issues & Solutions

### "Build fails on deployment"
- Ensure Node.js v16+ is used
- Run locally: `npm run build` to see error details
- Check for TypeScript errors: `npm run typecheck`

### "Photo doesn't show"
- Ensure file is at `public/profile.jpg`
- Try hard refresh (Ctrl+F5)
- Check browser console for errors

### "Links go to 404"
- For GitHub Pages: Check base path in vite.config.ts
- For others: Verify URLs are correct
- Test with `npm run preview`

### "Slow performance"
- Optimize images (use TinyPNG)
- Use Vercel or Netlify for best CDN
- Check bundle size: `npm run build`

---

## 📞 Support Resources

- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com
- **GitHub Pages**: https://pages.github.com
- **Vite Docs**: https://vitejs.dev
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com

---

## 🎉 You're All Set!

Your portfolio is now:
✅ Personalized with your information  
✅ Showcasing your real projects  
✅ Ready for deployment  
✅ SEO optimized  
✅ Mobile responsive  
✅ Professional and modern  

**Next action**: Add your profile photo and deploy!

Good luck with your job search! 🚀
