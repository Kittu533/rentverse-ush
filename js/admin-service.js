// Admin Service - Dummy Implementation for Property Finder
// Simulates the Rentverse Admin Management System

const AdminService = {
  // User Roles
  ROLES: {
    USER: 'USER',
    ADMIN: 'ADMIN'
  },

  // Simulate API delay
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  // Check if user is admin
  isAdmin(userId) {
    const users = Storage.get('users') || [];
    const user = users.find(u => u.id === userId);
    return user?.role === this.ROLES.ADMIN;
  },

  // Get current user role
  getCurrentUserRole() {
    const currentUser = Storage.get(STORAGE_KEYS.CURRENT_USER);
    return currentUser?.role || this.ROLES.USER;
  },

  // Initialize admin user if not exists
  initAdminUser() {
    const users = Storage.get('users') || [];
    const adminExists = users.some(u => u.role === this.ROLES.ADMIN);

    if (!adminExists) {
      const adminUser = {
        id: 'admin-001',
        email: 'admin@propertyfinder.com',
        password: 'admin123', // In real app, this would be hashed
        fullName: 'Admin User',
        phone: '+62 812-0000-0000',
        role: this.ROLES.ADMIN,
        isActive: true,
        createdAt: new Date().toISOString()
      };
      users.push(adminUser);
    }

    // Add demo user if not exists
    const demoUserExists = users.some(u => u.email === 'user@demo.com');
    if (!demoUserExists) {
      const demoUser = {
        id: 'user-demo-001',
        email: 'user@demo.com',
        password: 'demo1234',
        fullName: 'Demo User',
        phone: '+62 812-1234-5678',
        role: this.ROLES.USER,
        isActive: true,
        createdAt: new Date().toISOString()
      };
      users.push(demoUser);
    }

    Storage.set('users', users);
  },

  // Get all users (Admin only)
  async getAllUsers(filters = {}) {
    await this.delay(500);
    let users = Storage.get('users') || [];

    // Apply filters
    if (filters.role) {
      users = users.filter(u => u.role === filters.role);
    }
    if (filters.search) {
      const search = filters.search.toLowerCase();
      users = users.filter(u => 
        u.fullName?.toLowerCase().includes(search) ||
        u.email?.toLowerCase().includes(search)
      );
    }

    // Remove sensitive data
    return users.map(u => ({
      id: u.id,
      email: u.email,
      fullName: u.fullName,
      phone: u.phone,
      role: u.role,
      isActive: u.isActive !== false,
      createdAt: u.createdAt
    }));
  },

  // Create user (Admin only)
  async createUser(userData) {
    await this.delay(800);
    const users = Storage.get('users') || [];

    // Check if email exists
    if (users.some(u => u.email === userData.email)) {
      throw new Error('Email already registered');
    }

    const newUser = {
      id: generateId(),
      email: userData.email,
      password: userData.password,
      fullName: userData.fullName,
      phone: userData.phone || '',
      role: userData.role || this.ROLES.USER,
      isActive: true,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    Storage.set('users', users);

    return {
      success: true,
      user: {
        id: newUser.id,
        email: newUser.email,
        fullName: newUser.fullName,
        role: newUser.role
      },
      message: 'User created successfully'
    };
  },

  // Update user (Admin only)
  async updateUser(userId, updateData) {
    await this.delay(500);
    const users = Storage.get('users') || [];
    const index = users.findIndex(u => u.id === userId);

    if (index === -1) {
      throw new Error('User not found');
    }

    // Update allowed fields
    if (updateData.fullName) users[index].fullName = updateData.fullName;
    if (updateData.phone) users[index].phone = updateData.phone;
    if (updateData.role) users[index].role = updateData.role;
    if (typeof updateData.isActive === 'boolean') users[index].isActive = updateData.isActive;

    users[index].updatedAt = new Date().toISOString();
    Storage.set('users', users);

    return {
      success: true,
      user: users[index],
      message: 'User updated successfully'
    };
  },

  // Delete user (Admin only)
  async deleteUser(userId) {
    await this.delay(500);
    let users = Storage.get('users') || [];
    const user = users.find(u => u.id === userId);

    if (!user) {
      throw new Error('User not found');
    }

    if (user.role === this.ROLES.ADMIN) {
      throw new Error('Cannot delete admin user');
    }

    users = users.filter(u => u.id !== userId);
    Storage.set('users', users);

    return {
      success: true,
      message: 'User deleted successfully'
    };
  },

  // Get dashboard statistics (Admin only)
  async getDashboardStats() {
    await this.delay(500);
    const users = Storage.get('users') || [];
    const properties = Storage.get(STORAGE_KEYS.PROPERTIES) || [];
    const bookings = Storage.get('bookings') || [];

    const now = new Date();
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    return {
      users: {
        total: users.length,
        admins: users.filter(u => u.role === this.ROLES.ADMIN).length,
        newThisMonth: users.filter(u => new Date(u.createdAt) >= thisMonth).length
      },
      properties: {
        total: properties.length,
        approved: properties.filter(p => p.listingStatus === 'APPROVED' || !p.listingStatus).length,
        pending: properties.filter(p => p.listingStatus === 'PENDING_REVIEW').length,
        rejected: properties.filter(p => p.listingStatus === 'REJECTED').length,
        newThisMonth: properties.filter(p => new Date(p.createdAt) >= thisMonth).length
      },
      bookings: {
        total: bookings.length,
        pending: bookings.filter(b => b.status === 'PENDING').length,
        active: bookings.filter(b => b.status === 'ACTIVE').length,
        completed: bookings.filter(b => b.status === 'COMPLETED').length,
        totalRevenue: bookings
          .filter(b => b.payment?.status === 'COMPLETED')
          .reduce((sum, b) => sum + b.rentAmount, 0)
      }
    };
  },

  // Property Types Management
  propertyTypes: {
    async getAll() {
      await AdminService.delay(300);
      return Storage.get('property_types') || [
        { id: 'house', name: 'Rumah', icon: '🏠', description: 'Residential house' },
        { id: 'villa', name: 'Villa', icon: '🏡', description: 'Luxury villa' },
        { id: 'apartment', name: 'Apartemen', icon: '🏢', description: 'Apartment unit' },
        { id: 'land', name: 'Tanah', icon: '🌍', description: 'Land/plot' },
        { id: 'commercial', name: 'Komersial', icon: '🏪', description: 'Commercial property' }
      ];
    },

    async create(typeData) {
      await AdminService.delay(500);
      const types = await this.getAll();
      
      if (types.some(t => t.id === typeData.id)) {
        throw new Error('Property type ID already exists');
      }

      types.push({
        id: typeData.id,
        name: typeData.name,
        icon: typeData.icon || '🏠',
        description: typeData.description || '',
        createdAt: new Date().toISOString()
      });

      Storage.set('property_types', types);
      return { success: true, message: 'Property type created' };
    },

    async update(typeId, updateData) {
      await AdminService.delay(500);
      const types = await this.getAll();
      const index = types.findIndex(t => t.id === typeId);

      if (index === -1) {
        throw new Error('Property type not found');
      }

      types[index] = { ...types[index], ...updateData };
      Storage.set('property_types', types);
      return { success: true, message: 'Property type updated' };
    },

    async delete(typeId) {
      await AdminService.delay(500);
      let types = await this.getAll();
      types = types.filter(t => t.id !== typeId);
      Storage.set('property_types', types);
      return { success: true, message: 'Property type deleted' };
    }
  },

  // Amenities Management
  amenities: {
    async getAll() {
      await AdminService.delay(300);
      return Storage.get('amenities') || [
        { id: 'parking', name: 'Parkir', icon: '🚗', category: 'basic' },
        { id: 'pool', name: 'Kolam Renang', icon: '🏊', category: 'luxury' },
        { id: 'garden', name: 'Taman', icon: '🌳', category: 'outdoor' },
        { id: 'wifi', name: 'WiFi', icon: '📶', category: 'basic' },
        { id: 'security', name: 'Security 24/7', icon: '🔒', category: 'basic' },
        { id: 'ac', name: 'AC', icon: '❄️', category: 'basic' },
        { id: 'gym', name: 'Gym', icon: '💪', category: 'luxury' },
        { id: 'cctv', name: 'CCTV', icon: '📹', category: 'basic' },
        { id: 'smart_home', name: 'Smart Home', icon: '🏠', category: 'luxury' },
        { id: 'playground', name: 'Playground', icon: '🎠', category: 'outdoor' }
      ];
    },

    async getCategories() {
      await AdminService.delay(200);
      return ['basic', 'luxury', 'outdoor', 'entertainment'];
    },

    async create(amenityData) {
      await AdminService.delay(500);
      const amenities = await this.getAll();
      
      if (amenities.some(a => a.id === amenityData.id)) {
        throw new Error('Amenity ID already exists');
      }

      amenities.push({
        id: amenityData.id,
        name: amenityData.name,
        icon: amenityData.icon || '✓',
        category: amenityData.category || 'basic',
        createdAt: new Date().toISOString()
      });

      Storage.set('amenities', amenities);
      return { success: true, message: 'Amenity created' };
    },

    async update(amenityId, updateData) {
      await AdminService.delay(500);
      const amenities = await this.getAll();
      const index = amenities.findIndex(a => a.id === amenityId);

      if (index === -1) {
        throw new Error('Amenity not found');
      }

      amenities[index] = { ...amenities[index], ...updateData };
      Storage.set('amenities', amenities);
      return { success: true, message: 'Amenity updated' };
    },

    async delete(amenityId) {
      await AdminService.delay(500);
      let amenities = await this.getAll();
      amenities = amenities.filter(a => a.id !== amenityId);
      Storage.set('amenities', amenities);
      return { success: true, message: 'Amenity deleted' };
    }
  },

  // Prediction Service Toggle (Admin only)
  prediction: {
    async getStatus() {
      await AdminService.delay(200);
      return {
        enabled: Storage.get('prediction_enabled') !== false,
        lastUpdated: Storage.get('prediction_last_updated') || null
      };
    },

    async toggle() {
      await AdminService.delay(300);
      const current = Storage.get('prediction_enabled') !== false;
      Storage.set('prediction_enabled', !current);
      Storage.set('prediction_last_updated', new Date().toISOString());
      return {
        success: true,
        enabled: !current,
        message: `Prediction service ${!current ? 'enabled' : 'disabled'}`
      };
    }
  }
};

// Initialize admin user on load
AdminService.initAdminUser();
