# SnackSter Website Deployment Guide

This guide will help you deploy the SnackSter website to various platforms.

## 🚀 Quick Deploy to Vercel (Recommended)

### Step 1: Prepare Your Repository
1. Push your code to GitHub/GitLab/Bitbucket
2. Ensure all files are committed and pushed

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with your GitHub account
3. Click "New Project"
4. Import your SnackSter repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"

### Step 3: Configure Domain
1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain (e.g., snackster.in)
4. Update DNS records as instructed

## 🌐 Other Deployment Options

### Netlify Deployment
1. Go to [netlify.com](https://netlify.com)
2. Connect your repository
3. Build command: `npm run build`
4. Publish directory: `out` (if using static export)
5. Deploy

### AWS Amplify
1. Go to AWS Amplify Console
2. Connect your repository
3. Build settings will auto-detect
4. Deploy

## 🔧 Pre-Deployment Checklist

### 1. Update Business Information
- [ ] Phone numbers in all components
- [ ] WhatsApp number
- [ ] Instagram handle
- [ ] Email address
- [ ] Business address
- [ ] FSSAI license number
- [ ] GST number

### 2. SEO Optimization
- [ ] Update meta tags in `layout.tsx`
- [ ] Add Google Analytics tracking code
- [ ] Update structured data
- [ ] Add sitemap.xml
- [ ] Configure robots.txt

### 3. Images & Assets
- [ ] Add favicon.ico
- [ ] Add og-image.jpg (1200x630px)
- [ ] Optimize all images
- [ ] Add logo files

### 4. Testing
- [ ] Test on mobile devices
- [ ] Test WhatsApp links
- [ ] Test all CTAs
- [ ] Check loading speed
- [ ] Validate HTML/CSS

## 📱 WhatsApp Business Setup

### 1. WhatsApp Business Account
1. Download WhatsApp Business app
2. Set up business profile
3. Add business hours
4. Set up quick replies

### 2. Website Integration
- All WhatsApp links are pre-configured
- Update phone number in components
- Test message format

## 🔍 SEO Setup

### 1. Google Search Console
1. Add your domain to Search Console
2. Verify ownership
3. Submit sitemap
4. Monitor performance

### 2. Google Analytics
1. Create GA4 property
2. Add tracking code to `layout.tsx`
3. Set up goals for WhatsApp clicks

### 3. Local SEO
1. Create Google My Business listing
2. Add business information
3. Upload photos
4. Encourage reviews

## 🎨 Customization After Deployment

### 1. Update Content
- Modify combo packs and prices
- Update delivery areas
- Change business hours
- Add new features

### 2. Add Features
- Online ordering system
- Payment gateway integration
- Customer reviews system
- Live chat widget

### 3. Performance Optimization
- Image optimization
- Code splitting
- Caching strategies
- CDN setup

## 📊 Analytics & Tracking

### 1. WhatsApp Analytics
- Track message clicks
- Monitor conversion rates
- Analyze peak ordering times

### 2. Website Analytics
- Page views and sessions
- User behavior
- Conversion tracking
- Mobile vs desktop usage

## 🔒 Security & Compliance

### 1. SSL Certificate
- Vercel provides free SSL
- Ensure HTTPS is enabled
- Check security headers

### 2. Privacy Policy
- Add privacy policy page
- GDPR compliance
- Cookie consent

### 3. Legal Compliance
- FSSAI license display
- GST information
- Terms of service

## 🚨 Troubleshooting

### Common Issues
1. **Build Errors**: Check Node.js version (18+)
2. **Styling Issues**: Clear browser cache
3. **WhatsApp Links**: Verify phone number format
4. **SEO Issues**: Check meta tags and structured data

### Performance Issues
1. **Slow Loading**: Optimize images
2. **Mobile Issues**: Test responsive design
3. **SEO Problems**: Validate structured data

## 📞 Support

For deployment issues:
- **Vercel Support**: [vercel.com/support](https://vercel.com/support)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **SnackSter Support**: hello@snackster.in

---

**Happy Deploying! 🚀** 