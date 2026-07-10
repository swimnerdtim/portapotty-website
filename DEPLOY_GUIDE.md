# Quick Deployment Guide

## Easiest Option: GitHub Pages (100% Free)

### Step 1: Create GitHub Account
1. Go to github.com
2. Click "Sign up"
3. Create account (use business email)

### Step 2: Upload Your Site
1. Click "New repository" (green button)
2. Name it: `portapotty-website`
3. Make it public
4. Click "Create repository"
5. Click "uploading an existing file"
6. Drag the entire `portapotty-website` folder
7. Click "Commit changes"

### Step 3: Enable GitHub Pages
1. Go to repository Settings (gear icon)
2. Scroll to "Pages" in left sidebar
3. Under "Source": 
   - Select branch: `main`
   - Select folder: `/(root)`
4. Click "Save"
5. Wait 2-3 minutes

### Step 4: Your Site is Live!
Your site URL: `https://YOURUSERNAME.github.io/portapotty-website/`

**Important:** You'll need to update the `base` in `vite.config.js`:

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/portapotty-website/', // Add this line
})
```

Then rebuild:
```bash
npm run build
```

And re-upload the `dist/` folder.

---

## Better Option: Netlify (Free + Custom Domain)

### Why Netlify is Better
- ✅ Custom domain support (yourcompany.com)
- ✅ Automatic HTTPS
- ✅ Faster loading
- ✅ Form handling (contact forms work)
- ✅ Still 100% free

### Step 1: Create Netlify Account
1. Go to netlify.com
2. Click "Sign up"
3. Choose "Sign up with GitHub"

### Step 2: Deploy Site
1. Click "Add new site" → "Import an existing project"
2. Choose GitHub
3. Select your `portapotty-website` repository
4. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click "Deploy site"

### Step 3: Site is Live!
- You'll get a URL like: `random-name-123.netlify.app`
- You can rename it: Site settings → Change site name → `hamptonroadsportapotty.netlify.app`

### Step 4: Add Custom Domain (Optional but Recommended)
1. Buy domain from Namecheap or GoDaddy ($10-15/year)
   - Recommended names:
     - hamptonroadsportapotty.com
     - norfolkportapotty.com
     - hamptonroadstoilets.com
2. In Netlify: Site settings → Domain management → Add custom domain
3. Follow Netlify instructions to point DNS
4. Domain goes live in 1-24 hours

---

## Option 3: Traditional Web Hosting

### Recommended Hosts (Cheap & Easy)
1. **Hostinger** - $2.99/month (includes domain)
2. **Namecheap** - $3.88/month
3. **Bluehost** - $4.95/month

### What You Get
- Custom domain included
- Email addresses (info@yourdomain.com)
- Easy file upload (cPanel)
- Phone/chat support

### How to Deploy
1. Sign up for hosting + domain
2. Log into cPanel
3. Go to File Manager
4. Upload everything from `dist/` folder to `public_html/`
5. Site goes live immediately

### Recommended Domain Names
- hamptonroadsportapotty.com ✅
- norfolkportapotty.com ✅
- virginiabeachportapotty.com ✅
- hamptonroadstoiletrentals.com ✅
- portapottynorfolkva.com ✅

**Tip:** Keep it simple, local, and keyword-rich

---

## After You Deploy

### Must Do Immediately
1. **Test site on mobile** - Most customers use phones
2. **Click every link** - Make sure nothing is broken
3. **Test phone number** - Tap it on mobile, make sure it calls
4. **Check all pages load** - Home, city pages, services, contact
5. **Test quote form** - Make sure it works (if using Netlify)

### Update These Files FIRST
Before going live, update:

1. **Phone number** - Replace `757-XXX-XXXX` everywhere
2. **Pricing** - Replace `$XXX` with real prices
3. **Email** - Update contact email address
4. **Business hours** - In Contact page and schema markup

Use "Find & Replace" in your code editor to do it all at once.

---

## Common Issues & Fixes

### "Site looks broken / no styling"
- **Fix:** Make sure CSS files are in the `dist/assets/` folder
- Clear browser cache (Ctrl+Shift+R)

### "Links don't work"
- **Fix:** If using GitHub Pages, update `vite.config.js` with correct base path
- Rebuild with `npm run build`

### "Phone number doesn't work on mobile"
- **Fix:** Make sure all phone numbers are wrapped in `<a href="tel:757-XXX-XXXX">`

### "Contact form doesn't work"
- **GitHub Pages:** Forms don't work, remove form or use Netlify
- **Netlify:** Forms work automatically
- **Self-hosted:** Need to set up form handling (hire developer)

---

## Adding Google Analytics (Track Visitors)

### Step 1: Create Google Analytics Account
1. Go to analytics.google.com
2. Set up account and property
3. Copy your "Measurement ID" (looks like: G-XXXXXXXXXX)

### Step 2: Add to Your Site
Add this code to `index.html` in the `<head>` section:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

Replace `G-XXXXXXXXXX` with your actual Measurement ID.

### Step 3: Rebuild & Deploy
```bash
npm run build
```

Upload new `dist/` folder to your hosting.

---

## SEO Setup After Launch

### 1. Google Business Profile (CRITICAL)
- Go to google.com/business
- Claim your business
- Add photos of units
- Get 5-star reviews
- **This is #1 most important for local SEO**

### 2. Google Search Console
- Go to search.google.com/search-console
- Add your website
- Submit sitemap (future improvement)
- Monitor ranking and clicks

### 3. Get Listed Everywhere
Submit your business to:
- Yelp.com
- Angi.com (formerly Angie's List)
- Thumbtack.com
- HomeAdvisor.com
- Local Chamber of Commerce
- BBB.org

### 4. Get Reviews
Ask happy customers to review you on:
- Google (most important)
- Yelp
- Facebook

**Tip:** 5+ reviews drastically improve conversions

---

## Cost Breakdown

### Free Option (GitHub Pages)
- **Hosting:** $0/month
- **Domain:** Buy separately ($10-15/year)
- **Total Year 1:** $10-15

### Recommended Option (Netlify)
- **Hosting:** $0/month
- **Domain:** $10-15/year
- **Forms:** Free
- **Total Year 1:** $10-15

### Traditional Hosting
- **Hostinger:** $35/year (includes domain)
- **Namecheap:** $46/year
- **Bluehost:** $60/year

**Bottom line:** You can get this site online for under $50/year total.

---

## Need Help?

### DIY Resources
- **GitHub Pages docs:** docs.github.com/pages
- **Netlify docs:** docs.netlify.com
- **React docs:** react.dev

### Hire Help
- **Fiverr:** $50-150 for deployment + customization
- **Upwork:** $25-50/hour developers
- **Local web developer:** $500-1000 for full setup + training

---

## What Success Looks Like

### Week 1
- ✅ Site is live
- ✅ Google can find it
- ✅ Phone number works on mobile

### Month 1
- ✅ Showing up in Google for business name
- ✅ Getting 50-100 monthly visitors
- ✅ 5-10 phone calls from website

### Month 3
- ✅ Ranking for "porta potty rental [your city]"
- ✅ 200-500 monthly visitors
- ✅ 20-50 phone calls from website

### Month 6
- ✅ Top 3 on Google for main keywords
- ✅ 500-1000 monthly visitors
- ✅ 50-100 phone calls from website
- ✅ Website pays for itself 100x over

---

**Ready to launch? Pick your deployment method above and go for it. You'll be live in under an hour!**
