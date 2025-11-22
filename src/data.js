// Data untuk Barber BOZQ - Ultra Modern Edition
export const barbershopData = {
  name: "BARBER BOZQ",
  tagline: "Premium Barbershop Experience",
  description: "Barber BOZQ menyediakan layanan potong rambut profesional dengan hasil terbaik. Kami melayani pria, wanita, dan anak-anak dengan berbagai gaya rambut modern dan kekinian.",
  
  contact: {
    phone: "0823-1432-6585",
    whatsapp: "62823-1432-6585",
    address: "Jl. Raya Kedungrandu, RT.01/RW.03, Kebumen, Kedungrandu, Kec. Patikraja, Kabupaten Banyumas, Jawa Tengah 53171",
    mapsUrl: "https://maps.app.goo.gl/rTZuASkrYJXhrSd59"
  },
  
  hours: {
    weekdays: "09:00 - 21:00",
    weekend: "09:00 - 21:00",
    description: "Buka Setiap Hari"
  },
  
  services: [
    {
      id: 1,
      name: "Cukur Dewasa & Remaja",
      price: 18000,
      description: "Potong rambut untuk dewasa dan remaja dengan gaya modern",
      icon: "fa-scissors",
      badge: "Popular"
    },
    {
      id: 2,
      name: "Cukur Balita (1-5 Tahun)",
      price: 18000,
      description: "Potong rambut khusus balita usia 1-5 tahun dengan ekstra sabar",
      icon: "fa-child"
    },
    {
      id: 3,
      name: "Cukur Anak (6-10 Tahun)",
      price: 25000,
      description: "Potong rambut untuk anak usia 6-10 tahun",
      icon: "fa-user"
    },
    {
      id: 4,
      name: "Cukur & Keramas (Lengkap)",
      price: 25000,
      description: "Paket lengkap potong rambut dan keramas",
      icon: "fa-shower",
      badge: "Best Value"
    },
    {
      id: 5,
      name: "Keramas & Tonic/Pomade",
      price: 10000,
      description: "Keramas dengan tonic atau pomade berkualitas",
      icon: "fa-spray-can"
    },
    {
      id: 6,
      name: "Kumis dan Jenggot",
      price: 10000,
      description: "Rapikan kumis dan jenggot dengan precision cut",
      icon: "fa-mustache"
    },
    {
      id: 7,
      name: "Semir Rambut",
      price: 50000,
      description: "Pewarnaan rambut profesional dengan produk berkualitas",
      icon: "fa-palette"
    },
    {
      id: 8,
      name: "Semir & Bleaching Rambut",
      price: 150000,
      priceNote: "Mulai dari",
      description: "Pewarnaan dan bleaching rambut dengan teknik modern",
      icon: "fa-magic",
      badge: "Premium"
    },
    {
      id: 9,
      name: "Hairlight Rambut",
      price: 150000,
      priceNote: "Mulai dari",
      description: "Highlight rambut untuk tampilan modern dan stylish",
      icon: "fa-star",
      badge: "Trending"
    }
  ],
  
  gallery: [
    {
      id: 1,
      src: "/price-list.jpg",
      alt: "Daftar Harga Barber BOZQ",
      title: "Daftar Harga",
      category: "info"
    },
    {
      id: 2,
      src: "/haircut-result.jpg",
      alt: "Hasil Potongan Rambut",
      title: "Classic Fade",
      category: "haircut"
    },
    {
      id: 3,
      src: "/haircut-result2.jpg",
      alt: "Hasil Potongan Rambut",
      title: "Modern Style",
      category: "haircut"
    }
  ],
  
  reviews: [
    {
      id: 1,
      author: "Budi Santoso",
      rating: 5,
      text: "Pelayanan sangat memuaskan, hasil potongan rapi dan sesuai keinginan! Barbernya profesional dan ramah.",
      date: "2024-01",
      avatar: "BS"
    },
    {
      id: 2,
      author: "Ahmad Rizki",
      rating: 5,
      text: "Harga terjangkau, pelayanan ramah, tempat bersih. Recommended banget! Pasti balik lagi.",
      date: "2024-01",
      avatar: "AR"
    },
    {
      id: 3,
      author: "Dimas Prasetyo",
      rating: 5,
      text: "Barbernya skilled, hasil selalu memuaskan. Langganan di sini! Worth it banget.",
      date: "2024-01",
      avatar: "DP"
    }
  ],
  
  features: [
    {
      icon: "fa-scissors",
      title: "Professional Barber",
      description: "Barber berpengalaman dan tersertifikasi",
      color: "blue"
    },
    {
      icon: "fa-clock",
      title: "Open Daily",
      description: "Buka setiap hari untuk kemudahan Anda",
      color: "green"
    },
    {
      icon: "fa-money-bill-wave",
      title: "Affordable Price",
      description: "Harga terjangkau dengan kualitas premium",
      color: "yellow"
    },
    {
      icon: "fa-store",
      title: "Cozy Place",
      description: "Tempat nyaman dengan interior modern",
      color: "red"
    }
  ],
  
  stats: [
    {
      icon: "fa-users",
      value: "1000+",
      label: "Happy Customers"
    },
    {
      icon: "fa-cut",
      value: "5000+",
      label: "Haircuts Done"
    },
    {
      icon: "fa-award",
      value: "5+",
      label: "Years Experience"
    },
    {
      icon: "fa-star",
      value: "5.0",
      label: "Average Rating"
    }
  ]
};

export default barbershopData;
