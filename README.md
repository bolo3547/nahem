# Nahem Academy Website

A professional, mobile-first school website for Nahem Academy - a private school in Kasalu, Nangoma, Mumbwa District, Zambia.

## 🎓 About

Nahem Academy provides quality education from Early Childhood Education (ECE) through Primary School to Secondary School (Form 1). This website serves as the school's official online presence for parents, guardians, and the community.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Deployment:** Vercel-ready

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── about/             # About Us page
│   ├── academics/         # Academic programs
│   ├── admissions/        # Enrollment information
│   ├── careers/           # Teaching vacancies
│   ├── gallery/           # Photo gallery
│   └── contact/           # Contact page
├── components/
│   ├── layout/            # Header, Footer
│   ├── home/              # Home page sections
│   ├── contact/           # Contact form
│   └── ui/                # Reusable UI components
└── styles/
    └── globals.css        # Global styles
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nahem-academy
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Deploy (Vercel will auto-detect Next.js)

### Environment Variables (if needed)

Create a `.env.local` file for any environment variables:
```
# Example (add as needed)
NEXT_PUBLIC_SITE_URL=https://nahemacademy.com
```

## 🎨 Customization

### Colors

The color palette is defined in `tailwind.config.ts`:
- **Primary:** Navy Blue (#0f172a)
- **Accent:** Gold (#d4a017)
- **Secondary:** White
- **Green:** For success states (#16a34a)

### Content Updates

To update school information:
1. Phone numbers: Update placeholder `+260 XXX XXX XXX` across all files
2. Images: Replace placeholder sections with actual school photos
3. Contact form: Connect to your backend or form service

### Adding Real Photos

Replace placeholder image sections in:
- `src/components/home/HeroSection.tsx`
- `src/app/gallery/page.tsx`
- Various other components

## 📱 Features

- ✅ Mobile-first responsive design
- ✅ SEO optimized with metadata
- ✅ Accessible (ARIA labels, semantic HTML)
- ✅ Fast loading (optimized for Vercel)
- ✅ Contact form with validation
- ✅ WhatsApp integration ready
- ✅ Clean, professional UI

## 🔮 Future Enhancements

The codebase is structured to support:
- Admin dashboard for content management
- Online application forms
- Parent portal
- News/announcements section
- Event calendar

## 📄 License

© Nahem Academy. All rights reserved.

## 📞 Support

For questions about this website, contact the development team or reach out to Nahem Academy directly.

---

**Motto:** Quality & Excellence in Education
