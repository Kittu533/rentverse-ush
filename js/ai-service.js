// AI Service - Dummy Implementation for Property Finder
// This simulates the RentVerse AI Service responses

const AIService = {
  // Simulate API delay
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  // Base prices by property type (in IDR)
  basePrices: {
    house: 2500000000,
    villa: 5000000000,
    apartment: 1500000000,
    land: 1000000000,
    commercial: 3500000000
  },

  // Location multipliers
  locationMultipliers: {
    'bali': 1.8,
    'jakarta': 1.5,
    'bandung': 1.0,
    'surabaya': 1.1,
    'yogyakarta': 0.9,
    'lombok': 1.3,
    'tangerang': 1.2,
    'bogor': 0.95,
    'default': 1.0
  },

  // Get location multiplier
  getLocationMultiplier(location) {
    const loc = location.toLowerCase();
    for (const [key, value] of Object.entries(this.locationMultipliers)) {
      if (loc.includes(key)) return value;
    }
    return this.locationMultipliers.default;
  },

  // Calculate predicted price based on property features
  calculatePredictedPrice(property) {
    const basePrice = this.basePrices[property.type] || this.basePrices.house;
    const locationMultiplier = this.getLocationMultiplier(property.location || '');
    
    // Area multiplier (per sqm)
    const areaMultiplier = property.landArea ? (property.landArea / 100) * 0.15 + 0.85 : 1;
    
    // Bedroom multiplier
    const bedroomMultiplier = 1 + (property.bedrooms || 0) * 0.08;
    
    // Bathroom multiplier
    const bathroomMultiplier = 1 + (property.bathrooms || 0) * 0.05;
    
    // Facilities multiplier
    const facilitiesCount = property.facilities?.length || 0;
    const facilitiesMultiplier = 1 + facilitiesCount * 0.03;
    
    // Calculate final price
    let predictedPrice = basePrice * locationMultiplier * areaMultiplier * 
                         bedroomMultiplier * bathroomMultiplier * facilitiesMultiplier;
    
    // Add some randomness (±10%)
    const randomFactor = 0.9 + Math.random() * 0.2;
    predictedPrice *= randomFactor;
    
    return Math.round(predictedPrice / 1000000) * 1000000; // Round to nearest million
  },

  // Predict price - simulates /api/v1/classify/price
  async predictPrice(propertyData) {
    await this.delay(1500); // Simulate API call
    
    const predictedPrice = this.calculatePredictedPrice(propertyData);
    const minPrice = Math.round(predictedPrice * 0.85);
    const maxPrice = Math.round(predictedPrice * 1.15);
    
    return {
      predicted_price: predictedPrice,
      price_range: {
        min: minPrice,
        max: maxPrice
      },
      currency: "IDR",
      confidence_score: (0.75 + Math.random() * 0.2).toFixed(2),
      status: "success",
      model_version: "AI Price Predictor v1.0",
      timestamp: new Date().toISOString()
    };
  },

  // Classify listing approval - simulates /api/v1/classify/approval
  async classifyApproval(propertyData) {
    await this.delay(2000); // Simulate API call
    
    const predictedPrice = this.calculatePredictedPrice(propertyData);
    const askingPrice = propertyData.asking_price || propertyData.price;
    const priceDeviation = ((askingPrice - predictedPrice) / predictedPrice) * 100;
    
    let approvalStatus = 'approved';
    let confidenceScore = 0.85;
    const approvalReasons = [];
    const recommendations = [];
    
    // Price analysis
    if (priceDeviation > 30) {
      approvalStatus = 'rejected';
      confidenceScore = 0.92;
      approvalReasons.push('Harga terlalu tinggi dari prediksi pasar (>' + Math.abs(priceDeviation).toFixed(1) + '%)');
      recommendations.push('Turunkan harga minimal 20% untuk mendekati harga pasar');
    } else if (priceDeviation > 15) {
      approvalStatus = 'needs_review';
      confidenceScore = 0.78;
      approvalReasons.push('Harga sedikit di atas prediksi pasar');
      recommendations.push('Pertimbangkan untuk menurunkan harga 10-15%');
    } else if (priceDeviation < -15) {
      approvalStatus = 'approved';
      confidenceScore = 0.88;
      approvalReasons.push('Harga sangat kompetitif');
      recommendations.push('Harga sudah sangat menarik untuk pembeli');
    } else {
      approvalReasons.push('Harga sesuai dengan prediksi pasar');
    }
    
    // Location analysis
    const locationMultiplier = this.getLocationMultiplier(propertyData.location || '');
    if (locationMultiplier >= 1.5) {
      approvalReasons.push('Lokasi premium dengan demand tinggi');
    } else if (locationMultiplier >= 1.2) {
      approvalReasons.push('Lokasi strategis');
    }
    
    // Facilities analysis
    const facilitiesCount = propertyData.facilities?.length || 0;
    if (facilitiesCount >= 5) {
      approvalReasons.push('Fasilitas lengkap dan menarik');
    } else if (facilitiesCount >= 3) {
      approvalReasons.push('Fasilitas memadai');
    } else if (facilitiesCount < 2) {
      recommendations.push('Tambahkan informasi fasilitas untuk meningkatkan daya tarik');
    }
    
    // Property specs analysis
    if (propertyData.bedrooms >= 3 && propertyData.bathrooms >= 2) {
      approvalReasons.push('Spesifikasi properti memenuhi standar keluarga');
    }
    
    if (propertyData.landArea >= 200) {
      approvalReasons.push('Luas tanah memadai');
    }
    
    return {
      approval_status: approvalStatus,
      confidence_score: parseFloat(confidenceScore.toFixed(2)),
      predicted_price: predictedPrice,
      asking_price: askingPrice,
      price_deviation: parseFloat(priceDeviation.toFixed(1)),
      approval_reasons: approvalReasons,
      recommendations: recommendations,
      market_analysis: {
        demand_level: locationMultiplier >= 1.3 ? 'high' : locationMultiplier >= 1.0 ? 'medium' : 'low',
        competition_level: Math.random() > 0.5 ? 'moderate' : 'high',
        estimated_time_to_sell: priceDeviation > 15 ? '3-6 bulan' : priceDeviation > 0 ? '1-3 bulan' : '< 1 bulan'
      },
      status: "success",
      timestamp: new Date().toISOString()
    };
  },

  // Get model info
  async getModelInfo() {
    await this.delay(500);
    
    return {
      model_version: "AI Property Analyzer v1.0",
      created_at: "2024-12-01T00:00:00Z",
      feature_columns: ["property_type", "bedrooms", "bathrooms", "area", "location", "facilities"],
      supported_property_types: ["house", "villa", "apartment", "land", "commercial"],
      is_loaded: true,
      performance_metrics: {
        accuracy: 0.84,
        confidence_avg: 0.82
      },
      status: "success"
    };
  }
};
