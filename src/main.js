import './style.css'
import barbershopData from './data.js'

// Format currency to IDR
const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price);
}

// Format phone number for WhatsApp
const formatWhatsApp = (phone) => {
  return phone.replace(/[^0-9]/g, '');
}

// Render stars for rating
const renderStars = (rating) => {
  return Array.from({length: 5}, (_, i) => 
    `<i class="fas fa-star ${i < rating ? 'text-yellow-400' : 'text-gray-300'}"></i>`
  ).join('');
}

// Create Hero Section - Ultra Modern
const createHeroSection = () => {
  return `
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
      <!-- Animated Background -->
      <div class="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <div class="absolute inset-0 opacity-20">
          <div class="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl animate-blob"></div>
          <div class="absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl animate-blob animation-delay-2000"></div>
          <div class="absolute bottom-0 left-1/2 w-96 h-96 bg-accent rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        </div>
      </div>
      
      <!-- Content -->
      <div class="relative z-10 container mx-auto px-4 py-20">
        <div class="max-w-5xl mx-auto text-center text-white">
          <!-- Badge -->
          <div class="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 border border-white/20">
            <i class="fas fa-cut mr-2 text-yellow-400"></i>
            <span class="text-sm font-medium">Premium Barbershop Since 2019</span>
          </div>
          
          <!-- Main Title -->
          <h1 class="text-6xl md:text-8xl font-black mb-6 leading-tight">
            <span class="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600">
              ${barbershopData.name}
            </span>
          </h1>
          
          <p class="text-2xl md:text-3xl mb-4 text-gray-300 font-light">
            ${barbershopData.tagline}
          </p>
          
          <p class="text-lg md:text-xl mb-10 text-gray-400 max-w-3xl mx-auto leading-relaxed">
            ${barbershopData.description}
          </p>
          
          <!-- CTA Buttons -->
          <div class="flex flex-wrap justify-center gap-4 mb-12">
            <a href="https://wa.me/${formatWhatsApp(barbershopData.contact.whatsapp)}?text=Halo%20Barber%20BOZQ,%20saya%20ingin%20booking" 
               target="_blank"
               class="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-green-500/50">
              <span class="absolute inset-0 bg-gradient-to-r from-green-600 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity"></span>
              <i class="fab fa-whatsapp mr-2 text-xl relative z-10"></i>
              <span class="relative z-10">Book via WhatsApp</span>
            </a>
            
            <a href="#services" 
               class="group relative inline-flex items-center px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-full border-2 border-white/30 overflow-hidden transition-all hover:scale-105 hover:bg-white/20">
              <i class="fas fa-list mr-2 relative z-10"></i>
              <span class="relative z-10">Lihat Layanan</span>
            </a>
          </div>
          
          <!-- Quick Info -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <i class="fas fa-phone-alt text-3xl text-yellow-400 mb-3"></i>
              <p class="text-sm text-gray-400 mb-1">Call Us</p>
              <p class="font-bold text-lg">${barbershopData.contact.phone}</p>
            </div>
            <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <i class="fas fa-clock text-3xl text-yellow-400 mb-3"></i>
              <p class="text-sm text-gray-400 mb-1">Open Hours</p>
              <p class="font-bold text-lg">${barbershopData.hours.weekdays}</p>
            </div>
            <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <i class="fas fa-map-marker-alt text-3xl text-yellow-400 mb-3"></i>
              <p class="text-sm text-gray-400 mb-1">Location</p>
              <a href="${barbershopData.contact.mapsUrl}" target="_blank" class="font-bold text-lg hover:text-yellow-400 transition-colors">
                View on Maps
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <i class="fas fa-chevron-down text-white text-2xl opacity-50"></i>
      </div>
    </section>
  `;
}

// Create Stats Section
const createStatsSection = () => {
  return `
    <section class="py-20 bg-gradient-to-r from-primary to-secondary">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          ${barbershopData.stats.map(stat => `
            <div class="text-center text-white">
              <div class="text-5xl mb-3">
                <i class="fas ${stat.icon}"></i>
              </div>
              <div class="text-4xl md:text-5xl font-black mb-2">${stat.value}</div>
              <div class="text-sm md:text-base opacity-90">${stat.label}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

// Create Services Section - Ultra Modern
const createServicesSection = () => {
  return `
    <section id="services" class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <!-- Section Header -->
        <div class="max-w-3xl mx-auto text-center mb-16">
          <div class="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span class="text-primary font-semibold text-sm">OUR SERVICES</span>
          </div>
          <h2 class="text-5xl font-black text-gray-900 mb-4">
            Layanan Premium Kami
          </h2>
          <p class="text-xl text-gray-600">
            Pilih layanan yang sesuai dengan gaya dan kebutuhan Anda
          </p>
        </div>
        
        <!-- Services Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          ${barbershopData.services.map(service => `
            <div class="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary">
              ${service.badge ? `
                <div class="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs font-bold rounded-full">
                  ${service.badge}
                </div>
              ` : ''}
              
              <div class="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <i class="fas ${service.icon} text-2xl text-white"></i>
              </div>
              
              <h3 class="text-2xl font-bold text-gray-900 mb-3">${service.name}</h3>
              <p class="text-gray-600 mb-4 leading-relaxed">${service.description}</p>
              
              <div class="flex items-baseline">
                ${service.priceNote ? `<span class="text-sm text-gray-500 mr-2">${service.priceNote}</span>` : ''}
                <span class="text-3xl font-black text-primary">${formatPrice(service.price)}</span>
              </div>
              
              <div class="mt-6 pt-6 border-t border-gray-100">
                <a href="https://wa.me/${formatWhatsApp(barbershopData.contact.whatsapp)}?text=Halo,%20saya%20ingin%20booking%20${encodeURIComponent(service.name)}" 
                   target="_blank"
                   class="inline-flex items-center text-primary font-semibold hover:text-secondary transition-colors group">
                  <span>Book Now</span>
                  <i class="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
                </a>
              </div>
            </div>
          `).join('')}
        </div>
        
        <!-- Bottom CTA -->
        <div class="text-center mt-12">
          <p class="text-gray-500 italic mb-4">
            <i class="fas fa-info-circle mr-2"></i>
            "DUDUK ANTENG, PULANG GANTENG - DUDUK MANIS, PULANG KLINIK"
          </p>
          <a href="https://wa.me/${formatWhatsApp(barbershopData.contact.whatsapp)}?text=Halo%20Barber%20BOZQ,%20saya%20ingin%20konsultasi" 
             target="_blank"
             class="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-full hover:scale-105 transition-transform">
            <i class="fab fa-whatsapp mr-2 text-xl"></i>
            Konsultasi Gratis via WhatsApp
          </a>
        </div>
      </div>
    </section>
  `;
}

// Create Gallery Section with Upload Feature - Ultra Modern
const createGallerySection = () => {
  return `
    <section id="gallery" class="py-20 bg-white">
      <div class="container mx-auto px-4">
        <!-- Section Header -->
        <div class="max-w-3xl mx-auto text-center mb-16">
          <div class="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span class="text-primary font-semibold text-sm">GALLERY</span>
          </div>
          <h2 class="text-5xl font-black text-gray-900 mb-4">
            Portfolio Kami
          </h2>
          <p class="text-xl text-gray-600">
            Lihat hasil karya terbaik dari barber profesional kami
          </p>
        </div>
        
        <!-- Gallery Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-12">
          ${barbershopData.gallery.map(image => `
            <div class="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 aspect-square cursor-pointer" 
                 onclick="openModal('${image.src}', '${image.title}')">
              <img src="${image.src}" 
                   alt="${image.alt}" 
                   class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div class="absolute bottom-0 left-0 right-0 p-6">
                  <h3 class="text-white text-2xl font-bold mb-2">${image.title}</h3>
                  <p class="text-white/80 text-sm">Click to view full size</p>
                </div>
              </div>
              <div class="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <i class="fas fa-expand text-primary text-xl"></i>
              </div>
            </div>
          `).join('')}
        </div>
        
        <!-- Upload Section (For Admin/Future) -->
        <div class="max-w-2xl mx-auto">
          <div class="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 border-2 border-dashed border-gray-300">
            <div class="text-center">
              <div class="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <i class="fas fa-camera text-4xl text-primary"></i>
              </div>
              <h3 class="text-2xl font-bold text-gray-900 mb-2">Share Your Haircut!</h3>
              <p class="text-gray-600 mb-6">
                Tag kami di Instagram atau kirim foto hasil potongan Anda via WhatsApp
              </p>
              <div class="flex flex-wrap justify-center gap-4">
                <a href="https://wa.me/${formatWhatsApp(barbershopData.contact.whatsapp)}?text=Halo,%20saya%20ingin%20share%20foto%20hasil%20potongan" 
                   target="_blank"
                   class="inline-flex items-center px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-full transition-colors">
                  <i class="fab fa-whatsapp mr-2"></i>
                  Send via WhatsApp
                </a>
                <button onclick="alert('Instagram: @barberbozq (coming soon)')" 
                        class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-full transition-all">
                  <i class="fab fa-instagram mr-2"></i>
                  Tag on Instagram
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Image Modal -->
    <div id="imageModal" class="hidden fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-sm" onclick="closeModal()">
      <button class="absolute top-8 right-8 w-14 h-14 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white text-2xl transition-all" onclick="closeModal()">
        <i class="fas fa-times"></i>
      </button>
      <div class="relative max-w-6xl max-h-full" onclick="event.stopPropagation()">
        <img id="modalImage" src="" alt="" class="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl" />
        <div class="text-center mt-6">
          <h3 id="modalTitle" class="text-white text-2xl font-bold"></h3>
        </div>
      </div>
    </div>
  `;
}

// Create Reviews Section - Ultra Modern
const createReviewsSection = () => {
  return `
    <section id="reviews" class="py-20 bg-gray-50">
      <div class="container mx-auto px-4">
        <!-- Section Header -->
        <div class="max-w-3xl mx-auto text-center mb-16">
          <div class="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span class="text-primary font-semibold text-sm">TESTIMONIALS</span>
          </div>
          <h2 class="text-5xl font-black text-gray-900 mb-4">
            Kata Pelanggan Kami
          </h2>
          <p class="text-xl text-gray-600">
            Kepuasan pelanggan adalah prioritas utama kami
          </p>
        </div>
        
        <!-- Reviews Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          ${barbershopData.reviews.map((review, index) => `
            <div class="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary" 
                 style="animation: fadeInUp 0.6s ease-out ${index * 0.1}s both">
              <!-- Rating Stars -->
              <div class="flex items-center mb-4">
                ${renderStars(review.rating)}
                <span class="ml-2 text-sm font-semibold text-gray-600">${review.rating}.0</span>
              </div>
              
              <!-- Review Text -->
              <p class="text-gray-700 text-lg leading-relaxed mb-6 italic">
                "${review.text}"
              </p>
              
              <!-- Author -->
              <div class="flex items-center pt-6 border-t border-gray-100">
                <div class="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-xl font-bold mr-4 shadow-lg">
                  ${review.avatar}
                </div>
                <div>
                  <h4 class="font-bold text-gray-900 text-lg">${review.author}</h4>
                  <p class="text-sm text-gray-500">Verified Customer</p>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        
        <!-- Add Review CTA -->
        <div class="text-center mt-12">
          <a href="https://wa.me/${formatWhatsApp(barbershopData.contact.whatsapp)}?text=Halo,%20saya%20ingin%20memberikan%20review" 
             target="_blank"
             class="inline-flex items-center px-8 py-4 bg-white text-primary font-bold rounded-full border-2 border-primary hover:bg-primary hover:text-white transition-all">
            <i class="fas fa-star mr-2"></i>
            Berikan Review Anda
          </a>
        </div>
      </div>
    </section>
  `;
}

// Create Contact Section - Ultra Modern
const createContactSection = () => {
  return `
    <section id="contact" class="py-20 bg-white">
      <div class="container mx-auto px-4">
        <!-- Section Header -->
        <div class="max-w-3xl mx-auto text-center mb-16">
          <div class="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span class="text-primary font-semibold text-sm">CONTACT US</span>
          </div>
          <h2 class="text-5xl font-black text-gray-900 mb-4">
            Kunjungi Kami
          </h2>
          <p class="text-xl text-gray-600">
            Kami siap melayani Anda dengan sepenuh hati
          </p>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          <!-- Contact Info -->
          <div class="space-y-6">
            <!-- Address Card -->
            <div class="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 shadow-lg">
              <div class="flex items-start">
                <div class="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mr-6 flex-shrink-0">
                  <i class="fas fa-map-marker-alt text-2xl text-white"></i>
                </div>
                <div>
                  <h3 class="text-2xl font-bold text-gray-900 mb-3">Alamat Kami</h3>
                  <p class="text-gray-600 leading-relaxed text-lg">
                    ${barbershopData.contact.address}
                  </p>
                  <a href="${barbershopData.contact.mapsUrl}" 
                     target="_blank"
                     class="inline-flex items-center mt-4 text-primary font-semibold hover:text-secondary transition-colors group">
                    <span>Buka di Google Maps</span>
                    <i class="fas fa-external-link-alt ml-2 group-hover:translate-x-1 transition-transform"></i>
                  </a>
                </div>
              </div>
            </div>
            
            <!-- Phone Card -->
            <div class="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 shadow-lg">
              <div class="flex items-start">
                <div class="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mr-6 flex-shrink-0">
                  <i class="fas fa-phone-alt text-2xl text-white"></i>
                </div>
                <div>
                  <h3 class="text-2xl font-bold text-gray-900 mb-3">Telepon / WhatsApp</h3>
                  <a href="tel:${barbershopData.contact.phone}" class="text-gray-600 text-2xl font-bold hover:text-primary transition-colors block mb-3">
                    ${barbershopData.contact.phone}
                  </a>
                  <a href="https://wa.me/${formatWhatsApp(barbershopData.contact.whatsapp)}?text=Halo%20Barber%20BOZQ" 
                     target="_blank"
                     class="inline-flex items-center px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-full transition-all">
                    <i class="fab fa-whatsapp mr-2 text-xl"></i>
                    Chat via WhatsApp
                  </a>
                </div>
              </div>
            </div>
            
            <!-- Hours Card -->
            <div class="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 shadow-lg">
              <div class="flex items-start">
                <div class="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mr-6 flex-shrink-0">
                  <i class="fas fa-clock text-2xl text-white"></i>
                </div>
                <div>
                  <h3 class="text-2xl font-bold text-gray-900 mb-3">Jam Operasional</h3>
                  <div class="space-y-2">
                    <div class="flex items-center justify-between">
                      <span class="text-gray-600 text-lg">Senin - Minggu</span>
                      <span class="font-bold text-gray-900 text-xl">${barbershopData.hours.weekdays}</span>
                    </div>
                    <div class="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold mt-2">
                      <i class="fas fa-check-circle mr-2"></i>
                      ${barbershopData.hours.description}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Google Maps Embed -->
          <div class="relative">
            <div class="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl overflow-hidden shadow-2xl h-full min-h-[600px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d247.4892676447!2d109.18486841896842!3d-7.571577769992436!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6556ce7c60aeb1%3A0x4fdbe0e39e3ec4e0!2sBarber%20BOZQ!5e0!3m2!1sen!2sid!4v1234567890"
                width="100%" 
                height="100%" 
                style="border:0;" 
                allowfullscreen="" 
                loading="lazy" 
                referrerpolicy="no-referrer-when-downgrade"
                class="w-full h-full">
              </iframe>
            </div>
          </div>
        </div>
        
        <!-- Bottom CTA -->
        <div class="text-center mt-16">
          <div class="max-w-3xl mx-auto bg-gradient-to-r from-primary to-secondary rounded-3xl p-12 text-white shadow-2xl">
            <h3 class="text-4xl font-black mb-4">Siap untuk Gaya Rambut Baru?</h3>
            <p class="text-xl mb-8 opacity-90">Book sekarang dan dapatkan pengalaman barbershop terbaik!</p>
            <a href="https://wa.me/${formatWhatsApp(barbershopData.contact.whatsapp)}?text=Halo%20Barber%20BOZQ,%20saya%20ingin%20booking" 
               target="_blank"
               class="inline-flex items-center px-10 py-5 bg-white text-primary font-black text-lg rounded-full hover:scale-105 transition-transform shadow-xl">
              <i class="fab fa-whatsapp mr-3 text-2xl"></i>
              BOOK NOW via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

// Create Footer - Ultra Modern
const createFooter = () => {
  return `
    <footer class="bg-gray-900 text-white py-16">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-7xl mx-auto mb-12">
          <!-- Brand -->
          <div class="md:col-span-2">
            <h3 class="text-3xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-600">
              ${barbershopData.name}
            </h3>
            <p class="text-gray-400 mb-6 leading-relaxed">
              ${barbershopData.description}
            </p>
            <div class="flex space-x-4">
              <a href="https://wa.me/${formatWhatsApp(barbershopData.contact.whatsapp)}" 
                 target="_blank"
                 class="w-12 h-12 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center transition-all hover:scale-110">
                <i class="fab fa-whatsapp text-xl"></i>
              </a>
              <a href="${barbershopData.contact.mapsUrl}" 
                 target="_blank"
                 class="w-12 h-12 bg-blue-500 hover:bg-blue-600 rounded-full flex items-center justify-center transition-all hover:scale-110">
                <i class="fab fa-google text-xl"></i>
              </a>
              <a href="#" 
                 class="w-12 h-12 bg-pink-500 hover:bg-pink-600 rounded-full flex items-center justify-center transition-all hover:scale-110">
                <i class="fab fa-instagram text-xl"></i>
              </a>
            </div>
          </div>
          
          <!-- Quick Links -->
          <div>
            <h4 class="text-xl font-bold mb-4">Quick Links</h4>
            <ul class="space-y-3">
              <li><a href="#services" class="text-gray-400 hover:text-white transition-colors">Layanan</a></li>
              <li><a href="#gallery" class="text-gray-400 hover:text-white transition-colors">Galeri</a></li>
              <li><a href="#reviews" class="text-gray-400 hover:text-white transition-colors">Ulasan</a></li>
              <li><a href="#contact" class="text-gray-400 hover:text-white transition-colors">Kontak</a></li>
            </ul>
          </div>
          
          <!-- Contact Info -->
          <div>
            <h4 class="text-xl font-bold mb-4">Kontak</h4>
            <ul class="space-y-3 text-gray-400">
              <li class="flex items-start">
                <i class="fas fa-phone-alt mt-1 mr-3 text-yellow-400"></i>
                <span>${barbershopData.contact.phone}</span>
              </li>
              <li class="flex items-start">
                <i class="fas fa-clock mt-1 mr-3 text-yellow-400"></i>
                <span>${barbershopData.hours.weekdays}<br/>Setiap Hari</span>
              </li>
            </ul>
          </div>
        </div>
        
        <!-- Bottom Bar -->
        <div class="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; ${new Date().getFullYear()} ${barbershopData.name}. All rights reserved.</p>
          <p class="mt-2 text-sm">Made with <i class="fas fa-heart text-red-500"></i> for better grooming experience</p>
        </div>
      </div>
    </footer>
  `;
}

// Create Navigation - Ultra Modern
const createNavigation = () => {
  return `
    <nav class="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl shadow-lg">
      <div class="container mx-auto px-4">
        <div class="flex items-center justify-between h-20">
          <!-- Logo -->
          <div class="flex items-center">
            <a href="#" class="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              <i class="fas fa-cut mr-2"></i>${barbershopData.name}
            </a>
          </div>
          
          <!-- Desktop Menu -->
          <div class="hidden md:flex items-center space-x-8">
            <a href="#" class="text-gray-700 hover:text-primary transition-colors font-semibold">Home</a>
            <a href="#services" class="text-gray-700 hover:text-primary transition-colors font-semibold">Layanan</a>
            <a href="#gallery" class="text-gray-700 hover:text-primary transition-colors font-semibold">Galeri</a>
            <a href="#reviews" class="text-gray-700 hover:text-primary transition-colors font-semibold">Ulasan</a>
            <a href="#contact" class="text-gray-700 hover:text-primary transition-colors font-semibold">Kontak</a>
            <a href="https://wa.me/${formatWhatsApp(barbershopData.contact.whatsapp)}?text=Halo%20Barber%20BOZQ" 
               target="_blank"
               class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-full hover:scale-105 transition-transform">
              <i class="fab fa-whatsapp mr-2"></i>
              Book Now
            </a>
          </div>
          
          <!-- Mobile Menu Button -->
          <button id="mobileMenuBtn" class="md:hidden w-12 h-12 flex items-center justify-center text-gray-700 text-2xl hover:text-primary transition-colors">
            <i class="fas fa-bars"></i>
          </button>
        </div>
      </div>
      
      <!-- Mobile Menu -->
      <div id="mobileMenu" class="hidden md:hidden bg-white border-t shadow-lg">
        <div class="container mx-auto px-4 py-6 space-y-4">
          <a href="#" class="block text-gray-700 hover:text-primary transition-colors font-semibold py-2">Home</a>
          <a href="#services" class="block text-gray-700 hover:text-primary transition-colors font-semibold py-2">Layanan</a>
          <a href="#gallery" class="block text-gray-700 hover:text-primary transition-colors font-semibold py-2">Galeri</a>
          <a href="#reviews" class="block text-gray-700 hover:text-primary transition-colors font-semibold py-2">Ulasan</a>
          <a href="#contact" class="block text-gray-700 hover:text-primary transition-colors font-semibold py-2">Kontak</a>
          <a href="https://wa.me/${formatWhatsApp(barbershopData.contact.whatsapp)}?text=Halo%20Barber%20BOZQ" 
             target="_blank"
             class="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-full">
            <i class="fab fa-whatsapp mr-2"></i>
            Book Now
          </a>
        </div>
      </div>
    </nav>
  `;
}

// Modal functions
window.openModal = (imageSrc, title) => {
  const modal = document.getElementById('imageModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  if (modal && modalImage && modalTitle) {
    modalImage.src = imageSrc;
    modalTitle.textContent = title;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

window.closeModal = () => {
  const modal = document.getElementById('imageModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
}

// Initialize the app
const initApp = () => {
  const app = document.querySelector('#app');
  
  app.innerHTML = `
    ${createNavigation()}
    <main>
      ${createHeroSection()}
      ${createStatsSection()}
      ${createServicesSection()}
      ${createGallerySection()}
      ${createReviewsSection()}
      ${createContactSection()}
    </main>
    ${createFooter()}
  `;
  
  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
  
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const navHeight = 80;
          const targetPosition = target.offsetTop - navHeight;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
          // Close mobile menu if open
          if (mobileMenu) {
            mobileMenu.classList.add('hidden');
          }
        }
      }
    });
  });
  
  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
      nav.classList.add('shadow-2xl');
    } else {
      nav.classList.remove('shadow-2xl');
    }
  });
}

// Run the app
initApp();
