// Mock Property Data for Property Finder App

const MOCK_PROPERTIES = [
  {
    id: 'prop001',
    title: 'Modern Villa with Ocean View',
    description: 'Luxurious modern villa featuring stunning ocean views, private pool, and contemporary design. Perfect for those seeking a peaceful retreat with all modern amenities. The property includes a spacious living area, gourmet kitchen, and beautifully landscaped gardens.',
    price: 8500000000,
    location: 'Seminyak, Bali',
    type: 'villa',
    bedrooms: 4,
    bathrooms: 3,
    landArea: 500,
    buildingArea: 350,
    facilities: ['parking', 'pool', 'garden', 'wifi', 'security', 'ac'],
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'
    ],
    ownerId: 'user001',
    ownerName: 'John Doe',
    ownerPhone: '+62 812-3456-7890',
    averageRating: 4.8,
    totalRatings: 24,
    createdAt: '2024-12-01T10:00:00Z'
  },
  {
    id: 'prop002',
    title: 'Cozy Family House in Jakarta',
    description: 'Beautiful family home in a quiet neighborhood. Features modern kitchen, spacious bedrooms, and a lovely backyard. Close to schools, shopping centers, and public transportation.',
    price: 2500000000,
    location: 'Kemang, Jakarta Selatan',
    type: 'house',
    bedrooms: 3,
    bathrooms: 2,
    landArea: 200,
    buildingArea: 150,
    facilities: ['parking', 'garden', 'wifi', 'security', 'ac'],
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'
    ],
    ownerId: 'user002',
    ownerName: 'Sarah Wilson',
    ownerPhone: '+62 813-9876-5432',
    averageRating: 4.5,
    totalRatings: 18,
    createdAt: '2024-11-28T14:30:00Z'
  },
  {
    id: 'prop003',
    title: 'Luxury Apartment in CBD',
    description: 'Premium apartment in the heart of Jakarta CBD. Fully furnished with high-end appliances, stunning city views, and access to exclusive amenities including gym, pool, and 24/7 concierge.',
    price: 3200000000,
    location: 'Sudirman, Jakarta Pusat',
    type: 'apartment',
    bedrooms: 2,
    bathrooms: 2,
    landArea: 0,
    buildingArea: 120,
    facilities: ['parking', 'pool', 'gym', 'wifi', 'security', 'ac', 'cctv'],
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'
    ],
    ownerId: 'user003',
    ownerName: 'Michael Chen',
    ownerPhone: '+62 811-2233-4455',
    averageRating: 4.7,
    totalRatings: 32,
    createdAt: '2024-12-10T09:15:00Z'
  },
  {
    id: 'prop004',
    title: 'Beachfront Villa Lombok',
    description: 'Stunning beachfront property with direct beach access. Traditional Lombok architecture meets modern comfort. Perfect for vacation home or investment property.',
    price: 12000000000,
    location: 'Senggigi, Lombok',
    type: 'villa',
    bedrooms: 5,
    bathrooms: 4,
    landArea: 800,
    buildingArea: 450,
    facilities: ['parking', 'pool', 'garden', 'wifi', 'security', 'ac', 'beach_access'],
    images: [
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800'
    ],
    ownerId: 'user001',
    ownerName: 'John Doe',
    ownerPhone: '+62 812-3456-7890',
    averageRating: 4.9,
    totalRatings: 15,
    createdAt: '2024-12-05T16:45:00Z'
  },
  {
    id: 'prop005',
    title: 'Strategic Land in Bandung',
    description: 'Prime land location perfect for residential or commercial development. Flat terrain with easy access to main roads. All permits ready for construction.',
    price: 1800000000,
    location: 'Dago, Bandung',
    type: 'land',
    bedrooms: 0,
    bathrooms: 0,
    landArea: 600,
    buildingArea: 0,
    facilities: [],
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800'
    ],
    ownerId: 'user004',
    ownerName: 'Ahmad Rizki',
    ownerPhone: '+62 815-6677-8899',
    averageRating: 4.2,
    totalRatings: 8,
    createdAt: '2024-11-20T11:00:00Z'
  },
  {
    id: 'prop006',
    title: 'Commercial Space Surabaya',
    description: 'Prime commercial space in busy shopping district. High foot traffic area, perfect for retail, restaurant, or office space. Includes parking facilities.',
    price: 5500000000,
    location: 'Tunjungan, Surabaya',
    type: 'commercial',
    bedrooms: 0,
    bathrooms: 2,
    landArea: 300,
    buildingArea: 250,
    facilities: ['parking', 'wifi', 'security', 'ac', 'cctv'],
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800'
    ],
    ownerId: 'user005',
    ownerName: 'Linda Susanto',
    ownerPhone: '+62 817-1122-3344',
    averageRating: 4.4,
    totalRatings: 12,
    createdAt: '2024-12-08T13:20:00Z'
  },
  {
    id: 'prop007',
    title: 'Minimalist House BSD City',
    description: 'Modern minimalist house in prestigious BSD City area. Smart home features, energy efficient design, and close to schools and shopping malls.',
    price: 3800000000,
    location: 'BSD City, Tangerang',
    type: 'house',
    bedrooms: 4,
    bathrooms: 3,
    landArea: 180,
    buildingArea: 200,
    facilities: ['parking', 'garden', 'wifi', 'security', 'ac', 'smart_home'],
    images: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800'
    ],
    ownerId: 'user002',
    ownerName: 'Sarah Wilson',
    ownerPhone: '+62 813-9876-5432',
    averageRating: 4.6,
    totalRatings: 21,
    createdAt: '2024-12-12T08:30:00Z'
  },
  {
    id: 'prop008',
    title: 'Studio Apartment Yogyakarta',
    description: 'Affordable studio apartment near universities. Fully furnished, perfect for students or young professionals. Walking distance to public transport.',
    price: 450000000,
    location: 'Sleman, Yogyakarta',
    type: 'apartment',
    bedrooms: 1,
    bathrooms: 1,
    landArea: 0,
    buildingArea: 35,
    facilities: ['parking', 'wifi', 'security', 'ac'],
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800'
    ],
    ownerId: 'user006',
    ownerName: 'Budi Santoso',
    ownerPhone: '+62 818-5566-7788',
    averageRating: 4.3,
    totalRatings: 45,
    createdAt: '2024-11-15T10:45:00Z'
  },
  {
    id: 'prop009',
    title: 'Rice Field View Villa Ubud',
    description: 'Tranquil villa surrounded by rice terraces. Traditional Balinese design with modern amenities. Perfect for meditation retreats or peaceful living.',
    price: 6500000000,
    location: 'Ubud, Bali',
    type: 'villa',
    bedrooms: 3,
    bathrooms: 2,
    landArea: 400,
    buildingArea: 250,
    facilities: ['parking', 'pool', 'garden', 'wifi', 'yoga_deck'],
    images: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
      'https://images.unsplash.com/photo-1604999333679-b86d54738315?w=800'
    ],
    ownerId: 'user007',
    ownerName: 'Made Wijaya',
    ownerPhone: '+62 819-8877-6655',
    averageRating: 4.9,
    totalRatings: 38,
    createdAt: '2024-12-03T15:00:00Z'
  },
  {
    id: 'prop010',
    title: 'Townhouse PIK Jakarta',
    description: 'Modern townhouse in exclusive PIK area. Waterfront living with marina access. Premium finishes and smart home technology throughout.',
    price: 7200000000,
    location: 'PIK, Jakarta Utara',
    type: 'house',
    bedrooms: 4,
    bathrooms: 4,
    landArea: 150,
    buildingArea: 280,
    facilities: ['parking', 'pool', 'wifi', 'security', 'ac', 'smart_home', 'marina'],
    images: [
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800'
    ],
    ownerId: 'user003',
    ownerName: 'Michael Chen',
    ownerPhone: '+62 811-2233-4455',
    averageRating: 4.7,
    totalRatings: 16,
    createdAt: '2024-12-15T12:00:00Z'
  },
  {
    id: 'prop011',
    title: 'Mountain View Land Puncak',
    description: 'Beautiful land with stunning mountain views. Perfect for villa development or weekend retreat. Cool climate and fresh air.',
    price: 2200000000,
    location: 'Puncak, Bogor',
    type: 'land',
    bedrooms: 0,
    bathrooms: 0,
    landArea: 1000,
    buildingArea: 0,
    facilities: [],
    images: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800'
    ],
    ownerId: 'user004',
    ownerName: 'Ahmad Rizki',
    ownerPhone: '+62 815-6677-8899',
    averageRating: 4.1,
    totalRatings: 6,
    createdAt: '2024-11-25T09:30:00Z'
  },
  {
    id: 'prop012',
    title: 'Penthouse Apartment Surabaya',
    description: 'Exclusive penthouse with panoramic city views. Private elevator access, rooftop terrace, and premium finishes. The ultimate urban luxury.',
    price: 9800000000,
    location: 'HR Muhammad, Surabaya',
    type: 'apartment',
    bedrooms: 3,
    bathrooms: 3,
    landArea: 0,
    buildingArea: 250,
    facilities: ['parking', 'pool', 'gym', 'wifi', 'security', 'ac', 'rooftop'],
    images: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800'
    ],
    ownerId: 'user005',
    ownerName: 'Linda Susanto',
    ownerPhone: '+62 817-1122-3344',
    averageRating: 4.8,
    totalRatings: 9,
    createdAt: '2024-12-18T14:15:00Z'
  },
  {
    id: 'prop013',
    title: 'Traditional Joglo House',
    description: 'Authentic Javanese Joglo house with modern renovations. Unique cultural heritage property with beautiful carved wood details.',
    price: 4500000000,
    location: 'Kotagede, Yogyakarta',
    type: 'house',
    bedrooms: 5,
    bathrooms: 3,
    landArea: 500,
    buildingArea: 400,
    facilities: ['parking', 'garden', 'wifi'],
    images: [
      'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=800'
    ],
    ownerId: 'user006',
    ownerName: 'Budi Santoso',
    ownerPhone: '+62 818-5566-7788',
    averageRating: 4.6,
    totalRatings: 14,
    createdAt: '2024-12-02T11:45:00Z'
  },
  {
    id: 'prop014',
    title: 'Cliff Villa Uluwatu',
    description: 'Spectacular cliff-top villa with infinity pool overlooking the ocean. Architectural masterpiece with world-class sunset views.',
    price: 25000000000,
    location: 'Uluwatu, Bali',
    type: 'villa',
    bedrooms: 6,
    bathrooms: 6,
    landArea: 1200,
    buildingArea: 600,
    facilities: ['parking', 'pool', 'garden', 'wifi', 'security', 'ac', 'spa', 'gym'],
    images: [
      'https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=800',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800'
    ],
    ownerId: 'user007',
    ownerName: 'Made Wijaya',
    ownerPhone: '+62 819-8877-6655',
    averageRating: 5.0,
    totalRatings: 28,
    createdAt: '2024-12-20T16:30:00Z'
  },
  {
    id: 'prop015',
    title: 'Warehouse Conversion Loft',
    description: 'Unique industrial loft space converted from historic warehouse. High ceilings, exposed brick, and modern amenities. Perfect for creative professionals.',
    price: 2800000000,
    location: 'Kota Tua, Jakarta',
    type: 'commercial',
    bedrooms: 2,
    bathrooms: 2,
    landArea: 0,
    buildingArea: 180,
    facilities: ['parking', 'wifi', 'ac'],
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800'
    ],
    ownerId: 'user001',
    ownerName: 'John Doe',
    ownerPhone: '+62 812-3456-7890',
    averageRating: 4.4,
    totalRatings: 11,
    createdAt: '2024-11-30T13:00:00Z'
  }
];

// Property type options
const PROPERTY_TYPES = [
  { value: 'all', label: 'Semua' },
  { value: 'house', label: 'Rumah' },
  { value: 'villa', label: 'Villa' },
  { value: 'apartment', label: 'Apartemen' },
  { value: 'land', label: 'Tanah' },
  { value: 'commercial', label: 'Komersial' }
];

// Facility options
const FACILITIES = [
  { value: 'parking', label: 'Parkir', icon: '🚗' },
  { value: 'pool', label: 'Kolam Renang', icon: '🏊' },
  { value: 'garden', label: 'Taman', icon: '🌳' },
  { value: 'wifi', label: 'WiFi', icon: '📶' },
  { value: 'security', label: 'Keamanan 24 Jam', icon: '🔒' },
  { value: 'ac', label: 'AC', icon: '❄️' },
  { value: 'gym', label: 'Gym', icon: '💪' },
  { value: 'cctv', label: 'CCTV', icon: '📹' },
  { value: 'smart_home', label: 'Smart Home', icon: '🏠' },
  { value: 'playground', label: 'Playground', icon: '🎠' }
];

// Location options
const LOCATIONS = [
  'Jakarta Selatan',
  'Jakarta Pusat',
  'Jakarta Utara',
  'Jakarta Barat',
  'Jakarta Timur',
  'Tangerang',
  'Bandung',
  'Surabaya',
  'Yogyakarta',
  'Bali',
  'Lombok',
  'Bogor'
];

// Initialize mock data in localStorage if not exists
function initMockData() {
  if (!Storage.has(STORAGE_KEYS.PROPERTIES)) {
    Storage.set(STORAGE_KEYS.PROPERTIES, MOCK_PROPERTIES);
  }
  
  // Initialize sample bookings for testing workflow
  if (!Storage.has('bookings')) {
    const sampleBookings = [
      {
        id: 'booking001',
        bookingCode: 'BK-TEST001',
        propertyId: 'prop001',
        propertyTitle: 'Modern Villa with Ocean View',
        propertyImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
        propertyLocation: 'Seminyak, Bali',
        tenantId: 'user-demo-001',
        tenantName: 'Demo User',
        tenantEmail: 'user@demo.com',
        tenantPhone: '+62 812-1234-5678',
        landlordId: 'user001',
        landlordName: 'John Doe',
        startDate: '2025-02-01',
        endDate: '2025-08-01',
        rentAmount: 4250000000,
        notes: 'Looking forward to staying at this beautiful villa',
        status: 'PENDING',
        rejectionReason: null,
        invoice: null,
        payment: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'booking002',
        bookingCode: 'BK-TEST002',
        propertyId: 'prop003',
        propertyTitle: 'Luxury Apartment in CBD',
        propertyImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
        propertyLocation: 'Sudirman, Jakarta Pusat',
        tenantId: 'user-demo-001',
        tenantName: 'Demo User',
        tenantEmail: 'user@demo.com',
        tenantPhone: '+62 812-1234-5678',
        landlordId: 'user003',
        landlordName: 'Michael Chen',
        startDate: '2025-01-15',
        endDate: '2025-07-15',
        rentAmount: 1600000000,
        notes: 'Need apartment for work assignment',
        status: 'APPROVED',
        rejectionReason: null,
        invoice: {
          invoiceNumber: 'INV/202501/ABC123',
          amount: 1600000000,
          status: 'DUE',
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          createdAt: new Date().toISOString()
        },
        payment: null,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    Storage.set('bookings', sampleBookings);
  }

  // Initialize sample pending property for admin review
  const properties = Storage.get(STORAGE_KEYS.PROPERTIES) || [];
  const hasPendingProperty = properties.some(p => p.listingStatus === 'PENDING_REVIEW');
  
  if (!hasPendingProperty) {
    const pendingProperty = {
      id: 'prop-pending-001',
      title: 'New Listing - Modern House',
      description: 'A beautiful modern house waiting for admin approval. This property features contemporary design with spacious rooms.',
      price: 3500000000,
      location: 'Pondok Indah, Jakarta Selatan',
      type: 'house',
      bedrooms: 4,
      bathrooms: 3,
      landArea: 250,
      buildingArea: 200,
      facilities: ['parking', 'garden', 'wifi', 'security', 'ac'],
      images: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'
      ],
      ownerId: 'user-demo-001',
      ownerName: 'Demo User',
      ownerPhone: '+62 812-1234-5678',
      listingStatus: 'PENDING_REVIEW',
      approvalHistory: [{
        status: 'PENDING_REVIEW',
        timestamp: new Date().toISOString(),
        note: 'Submitted for review',
        adminId: null
      }],
      viewCount: 0,
      uniqueViewers: [],
      averageRating: 0,
      totalRatings: 0,
      favoriteCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    properties.unshift(pendingProperty);
    Storage.set(STORAGE_KEYS.PROPERTIES, properties);
  }
}
