# Deployment Guide for Manojkumar's Data Analyst Portfolio

This guide covers deployment to various free platforms. Choose the one that suits your needs best.

## 🚀 Quick Start: Deployment Options

### Option 1: Vercel (Recommended) ⭐

**Why Vercel?**
- Zero-config deployment for Vite projects
- Automatic deployments on every push
- Free tier is perfect for portfolios
- Custom domain support
- Best performance for React apps

**Steps:**
1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Click "Deploy"
6. Done! Your site is live

**Custom Domain:**
- Go to Project Settings > Domains
- Add your custom domain and follow DNS instructions

---

### Option 2: Netlify

**Why Netlify?**
- Easy drag-and-drop deployment
- Excellent free tier
- Built-in form handling
- Automatic HTTPS

**Steps:**
1. Visit [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect GitHub and select repository
4. Build settings are auto-detected
5. Click "Deploy site"

---

### Option 3: GitHub Pages

**Why GitHub Pages?**
- No external service needed
- Integrated with your GitHub account
- Perfect for portfolios

**Steps:**
1. Update `vite.config.ts`:
   ```typescript
   export default defineConfig({
     base: '/portfolio/', // if repo name is 'portfolio'
     // ... rest of config
   });
   ```

2. Build: `npm run build`

3. Go to repository Settings > Pages

4. Select "Deploy from a branch"

5. Choose `main` or `master` branch and `/root` directory

6. Your site will be live at `https://yourusername.github.io/portfolio`

---

### Option 4: Railway

**Why Railway?**
- Modern deployment platform
- Good free tier
- Automatic deployments

**Steps:**
1. Visit [railway.app](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub"
4. Choose your repository
5. Add build command: `npm run build`
6. Deploy!

---

### Option 5: Render

**Why Render?**
- Easy setup for static sites
- Free tier with auto-deploys
- Good uptime

**Steps:**
1. Visit [render.com](https://render.com)
2. Create new "Static Site"
3. Connect your GitHub repository
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy!

---

## 📋 Pre-Deployment Checklist

Before deploying, ensure:

- [ ] All personal information is updated
- [ ] GitHub links point to your repositories
- [ ] LinkedIn URL is correct
- [ ] Email address is updated
- [ ] Profile photo is added to `public/` directory
- [ ] All projects descriptions are accurate
- [ ] No broken links in components
- [ ] Tested locally with `npm run dev`
- [ ] Built successfully with `npm run build`

---

## 🔧 Building Locally

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Check for TypeScript errors
npm run typecheck

# Lint code
npm run lint
```

---

## 🌐 Custom Domain Setup

### For Vercel:
1. Project Settings > Domains
2. Add domain and follow instructions

### For Netlify:
1. Site Settings > Domain Management
2. Add custom domain

### For GitHub Pages:
1. Repository Settings > Pages
2. Add custom domain in "Custom domain" field
3. Update DNS records at your registrar

---

## 📈 After Deployment

1. Test all links work correctly
2. Check responsive design on mobile
3. Verify dark mode works
4. Test contact form
5. Monitor site performance
6. Keep content updated

---

## 🆘 Troubleshooting

### Build Fails
- Check Node.js version: `node --version` (should be v16+)
- Clear cache: `npm ci` (instead of `npm install`)
- Check for TypeScript errors: `npm run typecheck`

### Site Shows 404
- Verify `dist/` folder was created
- Check base path in `vite.config.ts`
- For GitHub Pages, ensure repo name matches base path

### Slow Performance
- Optimize images in `public/` directory
- Use Vercel or Netlify for best CDN performance
- Check bundle size: `npm run build` shows stats

---

## 💡 Pro Tips

1. **Update Resume**: Place PDF in `public/resume.pdf`
2. **Analytics**: Add Google Analytics or similar
3. **SEO**: Meta tags already optimized in `index.html`
4. **Monitoring**: Set up monitoring on your deployment platform
5. **CI/CD**: GitHub Actions workflow provided in `.github/workflows/deploy.yml`

---

## 🔐 Security Notes

- Never commit `.env` files with secrets
- Update dependencies regularly: `npm update`
- Check for vulnerabilities: `npm audit`
- Use HTTPS (automatic on all platforms)
- Keep email visible only in Contact section

---

## 📞 Support

If you need help:
1. Check platform-specific documentation
2. Review error messages in deployment logs
3. Test locally first before deploying

---

**Happy Deploying! 🎉**

Your portfolio is now ready to impress recruiters!
