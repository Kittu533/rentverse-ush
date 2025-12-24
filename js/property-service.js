// Property Service - Dummy Implementation for Property Finder
// Simulates the Rentverse Property Management System

const PropertyService = {
  // Listing Status Enum
  LISTING_STATUS: {
    PENDING_REVIEW: 'PENDING_REVIEW',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED'
  },

  // Auto-approve setting key
  AUTO_APPROVE_KEY: 'property_auto_approve',

  // Simulate API delay
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  // Generate property code
  generatePropertyCode() {
    const prefix = 'PROP';
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `${prefix}-${random}`;
  },

  // Get auto-approve status
  getAutoApproveStatus() {
    return Storage.get(this.AUTO_APPROVE_KEY) || false;
  },

  // Toggle auto-approve (Admin only)
  async toggleAutoApprove() {
    await this.delay(300);
    const current = this.getAutoApproveStatus();
    Storage.set(this.AUTO_APPROVE_KEY, !current);
    return {
      success: true,
      autoApprove: !current,
      message: `Auto-approve ${!current ? 'enabled' : 'disabled'}`
    };
  },

  // Create property with status flow
  async createProperty(propertyData, userId) {
    await this.delay(1000);

    const autoApprove = this.getAutoApproveStatus();
    const properties = Storage.get(STORAGE_KEYS.PROPERTIES) || [];

    const newProperty = {
      ...propertyData,
      id: generateId(),
      propertyCode: this.generatePropertyCode(),
      ownerId: userId,
      listingStatus: autoApprove ? this.LISTING_STATUS.APPROVED : this.LISTING_STATUS.PENDING_REVIEW,
      approvalHistory: [{
        status: autoApprove ? this.LISTING_STATUS.APPROVED : this.LISTING_STATUS.PENDING_REVIEW,
        timestamp: new Date().toISOString(),
        note: autoApprove ? 'Auto-approved' : 'Submitted for review',
        adminId: autoApprove ? 'system' : null
      }],
      viewCount: 0,
      uniqueViewers: [],
      averageRating: 0,
      totalRatings: 0,
      favoriteCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    properties.unshift(newProperty);
    Storage.set(STORAGE_KEYS.PROPERTIES, properties);

    return {
      success: true,
      property: newProperty,
      message: autoApprove 
        ? 'Property listed successfully' 
        : 'Property submitted for review. Admin will review your listing.'
    };
  },

  // Get pending properties (Admin)
  async getPendingProperties() {
    await this.delay(500);
    const properties = Storage.get(STORAGE_KEYS.PROPERTIES) || [];
    return properties.filter(p => p.listingStatus === this.LISTING_STATUS.PENDING_REVIEW);
  },

  // Approve property (Admin)
  async approveProperty(propertyId, adminId, note = '') {
    await this.delay(800);
    const properties = Storage.get(STORAGE_KEYS.PROPERTIES) || [];
    const index = properties.findIndex(p => p.id === propertyId);

    if (index === -1) {
      throw new Error('Property not found');
    }

    properties[index].listingStatus = this.LISTING_STATUS.APPROVED;
    properties[index].approvalHistory = properties[index].approvalHistory || [];
    properties[index].approvalHistory.push({
      status: this.LISTING_STATUS.APPROVED,
      timestamp: new Date().toISOString(),
      note: note || 'Approved by admin',
      adminId: adminId
    });
    properties[index].updatedAt = new Date().toISOString();

    Storage.set(STORAGE_KEYS.PROPERTIES, properties);

    return {
      success: true,
      property: properties[index],
      message: 'Property approved successfully'
    };
  },

  // Reject property (Admin)
  async rejectProperty(propertyId, adminId, reason) {
    await this.delay(800);
    const properties = Storage.get(STORAGE_KEYS.PROPERTIES) || [];
    const index = properties.findIndex(p => p.id === propertyId);

    if (index === -1) {
      throw new Error('Property not found');
    }

    properties[index].listingStatus = this.LISTING_STATUS.REJECTED;
    properties[index].rejectionReason = reason;
    properties[index].approvalHistory = properties[index].approvalHistory || [];
    properties[index].approvalHistory.push({
      status: this.LISTING_STATUS.REJECTED,
      timestamp: new Date().toISOString(),
      note: reason,
      adminId: adminId
    });
    properties[index].updatedAt = new Date().toISOString();

    Storage.set(STORAGE_KEYS.PROPERTIES, properties);

    return {
      success: true,
      property: properties[index],
      message: 'Property rejected'
    };
  },

  // Get approval history
  async getApprovalHistory(propertyId) {
    await this.delay(300);
    const properties = Storage.get(STORAGE_KEYS.PROPERTIES) || [];
    const property = properties.find(p => p.id === propertyId);
    return property?.approvalHistory || [];
  },

  // Log property view
  async logPropertyView(propertyId, viewerId = null) {
    await this.delay(100);
    const properties = Storage.get(STORAGE_KEYS.PROPERTIES) || [];
    const index = properties.findIndex(p => p.id === propertyId);

    if (index === -1) return;

    properties[index].viewCount = (properties[index].viewCount || 0) + 1;
    
    if (viewerId) {
      properties[index].uniqueViewers = properties[index].uniqueViewers || [];
      if (!properties[index].uniqueViewers.includes(viewerId)) {
        properties[index].uniqueViewers.push(viewerId);
      }
    }

    // Log view history
    const viewHistory = Storage.get('property_views') || [];
    viewHistory.push({
      propertyId,
      viewerId: viewerId || 'anonymous',
      timestamp: new Date().toISOString()
    });
    Storage.set('property_views', viewHistory);

    properties[index].updatedAt = new Date().toISOString();
    Storage.set(STORAGE_KEYS.PROPERTIES, properties);
  },

  // Get view statistics
  async getViewStats(propertyId) {
    await this.delay(300);
    const properties = Storage.get(STORAGE_KEYS.PROPERTIES) || [];
    const property = properties.find(p => p.id === propertyId);
    const viewHistory = Storage.get('property_views') || [];
    const propertyViews = viewHistory.filter(v => v.propertyId === propertyId);

    // Calculate views by period
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const thisWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thisMonth = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    return {
      totalViews: property?.viewCount || 0,
      uniqueViewers: property?.uniqueViewers?.length || 0,
      viewsToday: propertyViews.filter(v => new Date(v.timestamp) >= today).length,
      viewsThisWeek: propertyViews.filter(v => new Date(v.timestamp) >= thisWeek).length,
      viewsThisMonth: propertyViews.filter(v => new Date(v.timestamp) >= thisMonth).length,
      viewHistory: propertyViews.slice(-50) // Last 50 views
    };
  },

  // Get rating statistics
  async getRatingStats(propertyId) {
    await this.delay(300);
    const ratings = Storage.get(STORAGE_KEYS.RATINGS) || [];
    const propertyRatings = ratings.filter(r => r.propertyId === propertyId);

    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    propertyRatings.forEach(r => {
      distribution[r.stars] = (distribution[r.stars] || 0) + 1;
    });

    const totalRatings = propertyRatings.length;
    const averageRating = totalRatings > 0 
      ? propertyRatings.reduce((sum, r) => sum + r.stars, 0) / totalRatings 
      : 0;

    return {
      averageRating: Math.round(averageRating * 10) / 10,
      totalRatings,
      distribution,
      recentRatings: propertyRatings.slice(-10).reverse()
    };
  },

  // Get favorite statistics
  async getFavoriteStats(propertyId) {
    await this.delay(300);
    const favorites = Storage.get(STORAGE_KEYS.FAVORITES) || [];
    const properties = Storage.get(STORAGE_KEYS.PROPERTIES) || [];
    const property = properties.find(p => p.id === propertyId);

    // Count how many users favorited this property
    const allUserFavorites = Storage.get('all_user_favorites') || {};
    let favoriteCount = 0;
    Object.values(allUserFavorites).forEach(userFavs => {
      if (userFavs.includes(propertyId)) favoriteCount++;
    });

    return {
      favoriteCount: property?.favoriteCount || favoriteCount,
      isFavorited: favorites.includes(propertyId)
    };
  },

  // Toggle favorite with tracking
  async toggleFavorite(propertyId, userId) {
    await this.delay(200);
    let favorites = Storage.get(STORAGE_KEYS.FAVORITES) || [];
    const properties = Storage.get(STORAGE_KEYS.PROPERTIES) || [];
    const index = properties.findIndex(p => p.id === propertyId);

    const isFavorited = favorites.includes(propertyId);

    if (isFavorited) {
      favorites = favorites.filter(id => id !== propertyId);
      if (index !== -1) {
        properties[index].favoriteCount = Math.max(0, (properties[index].favoriteCount || 1) - 1);
      }
    } else {
      favorites.push(propertyId);
      if (index !== -1) {
        properties[index].favoriteCount = (properties[index].favoriteCount || 0) + 1;
      }
    }

    Storage.set(STORAGE_KEYS.FAVORITES, favorites);
    Storage.set(STORAGE_KEYS.PROPERTIES, properties);

    // Track per-user favorites
    const allUserFavorites = Storage.get('all_user_favorites') || {};
    allUserFavorites[userId] = favorites;
    Storage.set('all_user_favorites', allUserFavorites);

    return {
      success: true,
      isFavorited: !isFavorited,
      favoriteCount: properties[index]?.favoriteCount || 0
    };
  },

  // Get featured properties (most viewed/rated)
  async getFeaturedProperties(limit = 6) {
    await this.delay(500);
    const properties = Storage.get(STORAGE_KEYS.PROPERTIES) || [];
    
    return properties
      .filter(p => p.listingStatus === this.LISTING_STATUS.APPROVED || !p.listingStatus)
      .sort((a, b) => {
        const scoreA = (a.viewCount || 0) + (a.averageRating || 0) * 10 + (a.favoriteCount || 0) * 5;
        const scoreB = (b.viewCount || 0) + (b.averageRating || 0) * 10 + (b.favoriteCount || 0) * 5;
        return scoreB - scoreA;
      })
      .slice(0, limit);
  },

  // Get properties as GeoJSON (for map)
  async getPropertiesGeoJSON() {
    await this.delay(300);
    const properties = Storage.get(STORAGE_KEYS.PROPERTIES) || [];
    
    // Generate random coordinates for demo (in Indonesia region)
    const getRandomCoords = (location) => {
      const baseCoords = {
        'bali': [-8.4095, 115.1889],
        'jakarta': [-6.2088, 106.8456],
        'bandung': [-6.9175, 107.6191],
        'surabaya': [-7.2575, 112.7521],
        'yogyakarta': [-7.7956, 110.3695],
        'lombok': [-8.6500, 116.3249]
      };

      const loc = location.toLowerCase();
      for (const [key, coords] of Object.entries(baseCoords)) {
        if (loc.includes(key)) {
          return [
            coords[1] + (Math.random() - 0.5) * 0.1,
            coords[0] + (Math.random() - 0.5) * 0.1
          ];
        }
      }
      return [106.8456 + (Math.random() - 0.5) * 2, -6.2088 + (Math.random() - 0.5) * 2];
    };

    const features = properties
      .filter(p => p.listingStatus === this.LISTING_STATUS.APPROVED || !p.listingStatus)
      .map(p => ({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: p.coordinates || getRandomCoords(p.location)
        },
        properties: {
          id: p.id,
          title: p.title,
          price: p.price,
          type: p.type,
          bedrooms: p.bedrooms,
          bathrooms: p.bathrooms,
          image: p.images?.[0],
          rating: p.averageRating
        }
      }));

    return {
      type: 'FeatureCollection',
      features
    };
  },

  // Get my properties with status summary
  async getMyProperties(userId) {
    await this.delay(500);
    const properties = Storage.get(STORAGE_KEYS.PROPERTIES) || [];
    const myProperties = properties.filter(p => p.ownerId === userId);

    const summary = {
      total: myProperties.length,
      approved: myProperties.filter(p => p.listingStatus === this.LISTING_STATUS.APPROVED || !p.listingStatus).length,
      pending: myProperties.filter(p => p.listingStatus === this.LISTING_STATUS.PENDING_REVIEW).length,
      rejected: myProperties.filter(p => p.listingStatus === this.LISTING_STATUS.REJECTED).length
    };

    return {
      properties: myProperties,
      summary
    };
  }
};
