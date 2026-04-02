# SnackSter - Late Night Chakna Delivery Website

A modern, SEO-optimized static website for SnackSter, a late-night chakna delivery service in Mohali, Punjab. Built with Next.js 14, TypeScript, and Tailwind CSS.

## 🍻 About SnackSter

**Tagline:** "Bro chakna 30 mins me tera gate pe!"

SnackSter is a late-night chakna, soda, and ice delivery service operating in Mohali, Punjab. We deliver fresh snacks to your doorstep between 6PM-12AM, perfect for parties, late-night cravings, and those moments when you need the perfect snack companion.

## ✨ Features

### 🎨 Design & UI
- **Dark Theme**: Modern dark mode with yellow and red accents
- **Mobile-First**: Fully responsive design optimized for all devices
- **Modern Layout**: Clean, professional design with smooth animations
- **Emoji-Friendly**: Fun and engaging emoji usage throughout the site

### 📱 User Experience
- **WhatsApp Integration**: Direct WhatsApp ordering with pre-filled messages
- **Floating WhatsApp Button**: Sticky WhatsApp button on mobile devices
- **Free Delivery Sticker**: Prominent display of delivery threshold
- **Clear CTAs**: Multiple call-to-action buttons throughout the site

### 🔍 SEO & Performance
- **SEO Optimized**: Complete meta tags, Open Graph, and structured data
- **Fast Loading**: Optimized for speed with Next.js 14
- **Local Business Schema**: Structured data for better search visibility
- **Mobile Optimized**: Perfect for mobile search and user experience

### 📄 Pages
1. **Home Page**: Hero section, combo packs, features, how it works, reviews
2. **About Page**: Company story, values, delivery areas, FSSAI info, future plans
3. **Contact Page**: WhatsApp, Instagram, business hours, location, FAQ

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd snackster
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🛠️ Customization

### Update Business Information

1. **Contact Details**: Update phone numbers and social media links in components
2. **Location**: Modify Google Maps links and address information
3. **Business Hours**: Adjust operating hours in the contact page
4. **Pricing**: Update combo pack prices and delivery charges

### Styling Customization

The website uses Tailwind CSS with custom CSS variables. Main color scheme:
- **Primary Yellow**: `#ffc107` (for CTAs and highlights)
- **Primary Red**: `#dc3545` (for accents and warnings)
- **Background**: Dark theme with gradients

### SEO Customization

1. **Meta Tags**: Update in `src/app/layout.tsx`
2. **Structured Data**: Modify LocalBusiness schema in layout
3. **Open Graph**: Update social media preview images
4. **Keywords**: Adjust for your target market

## 📱 WhatsApp Integration

The website includes multiple WhatsApp integration points:

- **Navigation CTA**: "Order Now" button in header
- **Floating Button**: Sticky WhatsApp button on mobile
- **Combo Cards**: Individual order buttons for each combo
- **Contact Page**: Direct WhatsApp contact method

### WhatsApp Message Format
```
"Hi! I want to order some chakna from SnackSter 🍻"
```

## 🗺️ Google Maps Integration

- **Location Links**: Direct links to Google Maps for the business location
- **Delivery Areas**: Comprehensive list of covered areas
- **Interactive Map**: Placeholder for future map integration

## 📊 Analytics & Tracking

To add analytics:

1. **Google Analytics**: Add GA4 tracking code to `layout.tsx`
2. **Facebook Pixel**: Add for social media advertising
3. **WhatsApp Business API**: For advanced order management

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect Repository**: Link your GitHub repository to Vercel
2. **Auto Deploy**: Automatic deployments on push to main branch
3. **Custom Domain**: Add your domain in Vercel dashboard
4. **Environment Variables**: Add any required environment variables

### Other Platforms

- **Netlify**: Compatible with Next.js static export
- **AWS Amplify**: Full Next.js support
- **DigitalOcean App Platform**: Easy deployment option

## 📋 Business Information

### Service Details
- **Operating Hours**: 6:00 PM - 12:00 AM (Daily)
- **Delivery Time**: 30 minutes or less
- **Free Delivery**: Orders above ₹199
- **Delivery Fee**: ₹30 for orders below ₹199

### Coverage Areas
- All phases of Mohali (1-10)
- Sectors 70-75, Mohali
- Kharar
- Zirakpur
- Panchkula (select areas)

### Legal Information
- **FSSAI License**: 12345678901234
- **GST Number**: 03AABCS1234Z1Z5
- **Business Type**: Proprietorship

## 🎯 Marketing Features

### Social Media Integration
- **Instagram**: Direct links to business profile
- **WhatsApp Business**: Professional business messaging
- **Social Proof**: Customer reviews and ratings

### Local SEO
- **Local Business Schema**: Complete structured data
- **Location Optimization**: Mohali-specific keywords
- **Mobile Optimization**: Perfect for local mobile searches

## 🔧 Development

### Project Structure
```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx           # Home page
│   ├── about/
│   │   └── page.tsx       # About page
│   ├── contact/
│   │   └── page.tsx       # Contact page
│   └── globals.css        # Global styles
├── components/
│   ├── Navigation.tsx     # Header navigation
│   ├── WhatsAppButton.tsx # Floating WhatsApp button
│   ├── ComboCard.tsx      # Combo pack component
│   └── FreeDeliverySticker.tsx # Delivery sticker
```

### Key Components

- **Navigation**: Responsive header with logo and CTAs
- **WhatsAppButton**: Floating action button for mobile
- **ComboCard**: Reusable product card component
- **FreeDeliverySticker**: Prominent delivery threshold display

## 📞 Support

For technical support or customization requests:
- **Email**: hello@snackster.in
- **WhatsApp**: +91 98765 43210

## 📄 License

This project is created for SnackSter business use. All rights reserved.

---

**Built with ❤️ for SnackSter - Mohali's Favorite Late-Night Chakna Delivery Service** 