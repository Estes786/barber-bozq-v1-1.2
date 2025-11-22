# Barber BOZQ - Web Application

## Project Overview
- **Name**: Barber BOZQ Web Application
- **Goal**: Website profesional untuk barbershop BOZQ yang menampilkan layanan, harga, galeri, dan ulasan pelanggan
- **Features**: 
  - Halaman landing page menarik dengan hero section
  - Daftar lengkap layanan dan harga
  - Galeri foto hasil potongan rambut
  - Ulasan pelanggan
  - Informasi jam operasional dan lokasi
  - Responsive design untuk mobile dan desktop
  - Integrasi dengan Google Maps

## URLs
- **Live Production**: https://barber-bozq-1-1-0.vercel.app/
- **Sandbox Demo**: https://3000-i1ipjojfg6f6xlwerqtq8-d0b9e1e2.sandbox.novita.ai
- **Google Maps**: https://maps.app.goo.gl/rTZuASkrYJXhrSd59
- **WhatsApp**: https://wa.me/6282314326585
- **Project Backup**: https://www.genspark.ai/api/files/s/6jK4TUe8

## Tech Stack
- **Frontend Framework**: Vanilla JavaScript + Vite
- **CSS Framework**: Tailwind CSS (CDN)
- **Icons**: Font Awesome
- **Build Tool**: Vite
- **Deployment**: Static hosting (Vercel/Netlify/GitHub Pages)

## Data Architecture
- **Data Storage**: Static data dalam file JavaScript (`src/data.js`)
- **Services**: 9 layanan barbershop dengan harga
- **Gallery**: 3 foto (daftar harga + hasil potongan)
- **Reviews**: 3 ulasan pelanggan
- **Data Flow**: Static data → JavaScript module → Dynamic HTML rendering

## Services & Pricing
1. Cukur Dewasa & Remaja - Rp 18.000
2. Cukur Balita (1-5 Tahun) - Rp 18.000
3. Cukur Anak (6-10 Tahun) - Rp 25.000
4. Cukur & Keramas (Lengkap) - Rp 25.000
5. Keramas & Tonic/Pomade - Rp 10.000
6. Kumis dan Jenggot - Rp 10.000
7. Semir Rambut - Rp 50.000
8. Semir & Bleaching Rambut - Mulai dari Rp 150.000
9. Hairlight Rambut - Mulai dari Rp 150.000

## Operating Hours
- **Senin - Minggu**: 09:00 - 21:00
- **Status**: Buka Setiap Hari

## User Guide
1. **Melihat Layanan**: Scroll ke bagian "Layanan Kami" atau klik menu "Layanan"
2. **Melihat Galeri**: Klik menu "Galeri" untuk melihat foto-foto hasil potongan
3. **Membaca Ulasan**: Klik menu "Ulasan" untuk melihat testimoni pelanggan
4. **Mendapatkan Lokasi**: Klik tombol "Lokasi Kami" atau "Dapatkan Petunjuk Arah" untuk membuka Google Maps
5. **Booking**: Datang langsung ke lokasi (lihat jam operasional)

## Features Implemented ✅
- ✅ Responsive navigation bar dengan mobile menu
- ✅ Hero section dengan call-to-action buttons
- ✅ Features section menampilkan keunggulan
- ✅ Services section dengan 9 layanan lengkap
- ✅ Gallery section dengan modal preview gambar
- ✅ Reviews section dengan rating bintang
- ✅ Contact section dengan jam operasional
- ✅ Footer dengan social links
- ✅ Smooth scrolling untuk navigasi
- ✅ Hover effects dan transitions
- ✅ Currency formatting (IDR)

## Features Not Yet Implemented
- ❌ Online booking system
- ❌ Admin panel untuk update layanan/harga
- ❌ Real-time reviews dari Google Maps API
- ❌ Multi-language support
- ❌ Payment integration
- ❌ Loyalty program/membership

## Recommended Next Steps
1. **Deploy to Production**: 
   - Deploy ke Vercel/Netlify untuk production URL
   - Setup custom domain jika diperlukan

2. **SEO Optimization**:
   - Add meta tags untuk SEO
   - Create sitemap.xml
   - Add structured data untuk Google Business

3. **Performance Optimization**:
   - Optimize images (WebP format)
   - Add lazy loading untuk images
   - Implement caching strategy

4. **Backend Integration** (Optional):
   - Setup Supabase untuk dynamic content
   - Create admin panel untuk update data
   - Add online booking system dengan database

5. **Analytics**:
   - Integrate Google Analytics
   - Add conversion tracking
   - Monitor user behavior

## Development
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Start with PM2 (for sandbox)
pm2 start ecosystem.config.cjs
pm2 logs barber-bozq --nostream
pm2 stop barber-bozq
```

## Deployment

### Option 1: Vercel (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### Option 2: Netlify
```bash
# Build the project
npm run build

# Deploy dist folder to Netlify via drag & drop or CLI
```

### Option 3: GitHub Pages
```bash
# Push to GitHub
git remote add origin <your-repo-url>
git push -u origin main

# Enable GitHub Pages in repository settings
# Select "Deploy from branch" and choose "main" branch with "/docs" or "/dist" folder
```

## Project Structure
```
webapp/
├── public/               # Static assets
│   ├── price-list.jpg
│   ├── haircut-result.jpg
│   ├── haircut-result2.jpg
│   └── vite.svg
├── src/
│   ├── main.js          # Main application logic
│   ├── data.js          # Barbershop data (services, reviews, etc.)
│   └── style.css        # Custom styles
├── dist/                # Production build (generated)
├── index.html           # HTML template
├── package.json         # Dependencies
├── ecosystem.config.cjs # PM2 configuration
└── README.md           # Documentation
```

## Contact & Support
- **Barbershop**: Barber BOZQ
- **Location**: [View on Google Maps](https://maps.app.goo.gl/rTZuASkrYJXhrSd59)
- **Hours**: 09:00 - 21:00 (Setiap Hari)

## Notes
- Aplikasi ini adalah static website tanpa backend
- Data services, reviews, dan gallery di-hardcode dalam `src/data.js`
- Untuk update data, edit file `src/data.js` dan rebuild
- Images disimpan di folder `public/`
- Menggunakan Tailwind CSS via CDN untuk styling

## License
Private - All rights reserved to Barber BOZQ

---

**Last Updated**: 2025-11-22
**Version**: 1.0.0
**Status**: ✅ Production Ready
