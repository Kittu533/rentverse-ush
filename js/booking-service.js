// Booking Service - Dummy Implementation for Property Finder
// Simulates the Rentverse Booking System

const BookingService = {
  // Booking Status Enum
  STATUS: {
    PENDING: 'PENDING',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED',
    ACTIVE: 'ACTIVE',
    COMPLETED: 'COMPLETED'
  },

  // Payment Methods
  PAYMENT_METHODS: {
    BANK_TRANSFER: 'BANK_TRANSFER',
    EWALLET: 'EWALLET',
    CREDIT_CARD: 'CREDIT_CARD',
    CASH: 'CASH'
  },

  // Payment Status
  PAYMENT_STATUS: {
    PENDING: 'PENDING',
    COMPLETED: 'COMPLETED',
    FAILED: 'FAILED',
    REFUNDED: 'REFUNDED'
  },

  // Invoice Status
  INVOICE_STATUS: {
    DUE: 'DUE',
    PAID: 'PAID',
    VOID: 'VOID',
    REFUNDED: 'REFUNDED'
  },

  // Simulate API delay
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  // Generate unique booking code
  generateBookingCode() {
    const prefix = 'BK';
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
  },

  // Generate invoice number
  generateInvoiceNumber() {
    const prefix = 'INV';
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `${prefix}/${year}${month}/${random}`;
  },

  // Calculate rental amount
  calculateRentalAmount(pricePerMonth, startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const months = diffDays / 30;
    return Math.round(pricePerMonth * months);
  },

  // Create new booking
  async createBooking(bookingData) {
    await this.delay(1000);

    const bookings = Storage.get('bookings') || [];
    const properties = Storage.get(STORAGE_KEYS.PROPERTIES) || [];
    const property = properties.find(p => p.id === bookingData.propertyId);

    if (!property) {
      throw new Error('Property not found');
    }

    // Check for conflicting bookings
    const conflictingBooking = bookings.find(b => 
      b.propertyId === bookingData.propertyId &&
      b.status !== this.STATUS.REJECTED &&
      b.status !== this.STATUS.COMPLETED &&
      this.datesOverlap(b.startDate, b.endDate, bookingData.startDate, bookingData.endDate)
    );

    if (conflictingBooking) {
      throw new Error('Property is already booked for selected dates');
    }

    const rentAmount = this.calculateRentalAmount(
      property.price / 12, // Assuming price is yearly, convert to monthly
      bookingData.startDate,
      bookingData.endDate
    );

    const newBooking = {
      id: generateId(),
      bookingCode: this.generateBookingCode(),
      propertyId: bookingData.propertyId,
      propertyTitle: property.title,
      propertyImage: property.images[0],
      propertyLocation: property.location,
      tenantId: bookingData.tenantId,
      tenantName: bookingData.tenantName,
      tenantEmail: bookingData.tenantEmail,
      tenantPhone: bookingData.tenantPhone,
      landlordId: property.ownerId,
      landlordName: property.ownerName,
      startDate: bookingData.startDate,
      endDate: bookingData.endDate,
      rentAmount: rentAmount,
      notes: bookingData.notes || '',
      status: this.STATUS.PENDING,
      rejectionReason: null,
      invoice: null,
      payment: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    bookings.push(newBooking);
    Storage.set('bookings', bookings);

    return {
      success: true,
      booking: newBooking,
      message: 'Booking request submitted successfully'
    };
  },

  // Check if dates overlap
  datesOverlap(start1, end1, start2, end2) {
    const s1 = new Date(start1);
    const e1 = new Date(end1);
    const s2 = new Date(start2);
    const e2 = new Date(end2);
    return s1 <= e2 && s2 <= e1;
  },

  // Get bookings for tenant
  async getMyBookings(tenantId) {
    await this.delay(500);
    const bookings = Storage.get('bookings') || [];
    return bookings.filter(b => b.tenantId === tenantId).sort((a, b) => 
      new Date(b.createdAt) - new Date(a.createdAt)
    );
  },

  // Get bookings for landlord (owner)
  async getOwnerBookings(landlordId) {
    await this.delay(500);
    const bookings = Storage.get('bookings') || [];
    return bookings.filter(b => b.landlordId === landlordId).sort((a, b) => 
      new Date(b.createdAt) - new Date(a.createdAt)
    );
  },

  // Get booking by ID
  async getBookingById(bookingId) {
    await this.delay(300);
    const bookings = Storage.get('bookings') || [];
    return bookings.find(b => b.id === bookingId);
  },

  // Get booked periods for a property
  async getBookedPeriods(propertyId) {
    await this.delay(300);
    const bookings = Storage.get('bookings') || [];
    return bookings
      .filter(b => b.propertyId === propertyId && 
        (b.status === this.STATUS.APPROVED || b.status === this.STATUS.ACTIVE))
      .map(b => ({
        startDate: b.startDate,
        endDate: b.endDate,
        status: b.status
      }));
  },

  // Approve booking (landlord action)
  async approveBooking(bookingId, landlordId) {
    await this.delay(800);
    const bookings = Storage.get('bookings') || [];
    const index = bookings.findIndex(b => b.id === bookingId);

    if (index === -1) {
      throw new Error('Booking not found');
    }

    if (bookings[index].landlordId !== landlordId) {
      throw new Error('Unauthorized');
    }

    if (bookings[index].status !== this.STATUS.PENDING) {
      throw new Error('Booking is not pending');
    }

    // Create invoice
    const invoice = {
      invoiceNumber: this.generateInvoiceNumber(),
      amount: bookings[index].rentAmount,
      status: this.INVOICE_STATUS.DUE,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
      createdAt: new Date().toISOString()
    };

    bookings[index].status = this.STATUS.APPROVED;
    bookings[index].invoice = invoice;
    bookings[index].updatedAt = new Date().toISOString();

    Storage.set('bookings', bookings);

    return {
      success: true,
      booking: bookings[index],
      message: 'Booking approved successfully'
    };
  },

  // Reject booking (landlord action)
  async rejectBooking(bookingId, landlordId, reason) {
    await this.delay(800);
    const bookings = Storage.get('bookings') || [];
    const index = bookings.findIndex(b => b.id === bookingId);

    if (index === -1) {
      throw new Error('Booking not found');
    }

    if (bookings[index].landlordId !== landlordId) {
      throw new Error('Unauthorized');
    }

    if (bookings[index].status !== this.STATUS.PENDING) {
      throw new Error('Booking is not pending');
    }

    bookings[index].status = this.STATUS.REJECTED;
    bookings[index].rejectionReason = reason || 'No reason provided';
    bookings[index].updatedAt = new Date().toISOString();

    Storage.set('bookings', bookings);

    return {
      success: true,
      booking: bookings[index],
      message: 'Booking rejected'
    };
  },

  // Process payment
  async processPayment(bookingId, paymentMethod) {
    await this.delay(1500);
    const bookings = Storage.get('bookings') || [];
    const index = bookings.findIndex(b => b.id === bookingId);

    if (index === -1) {
      throw new Error('Booking not found');
    }

    if (bookings[index].status !== this.STATUS.APPROVED) {
      throw new Error('Booking must be approved first');
    }

    // Simulate payment processing (90% success rate)
    const isSuccess = Math.random() > 0.1;

    const payment = {
      paymentId: generateId(),
      method: paymentMethod,
      amount: bookings[index].rentAmount,
      status: isSuccess ? this.PAYMENT_STATUS.COMPLETED : this.PAYMENT_STATUS.FAILED,
      transactionDate: new Date().toISOString()
    };

    bookings[index].payment = payment;

    if (isSuccess) {
      bookings[index].status = this.STATUS.ACTIVE;
      bookings[index].invoice.status = this.INVOICE_STATUS.PAID;
    }

    bookings[index].updatedAt = new Date().toISOString();
    Storage.set('bookings', bookings);

    return {
      success: isSuccess,
      payment: payment,
      booking: bookings[index],
      message: isSuccess ? 'Payment successful' : 'Payment failed. Please try again.'
    };
  },

  // Complete booking (when rental period ends)
  async completeBooking(bookingId) {
    await this.delay(500);
    const bookings = Storage.get('bookings') || [];
    const index = bookings.findIndex(b => b.id === bookingId);

    if (index === -1) {
      throw new Error('Booking not found');
    }

    bookings[index].status = this.STATUS.COMPLETED;
    bookings[index].updatedAt = new Date().toISOString();

    Storage.set('bookings', bookings);

    return {
      success: true,
      booking: bookings[index]
    };
  },

  // Generate rental agreement data
  async getRentalAgreement(bookingId) {
    await this.delay(500);
    const booking = await this.getBookingById(bookingId);

    if (!booking) {
      throw new Error('Booking not found');
    }

    if (booking.status !== this.STATUS.APPROVED && 
        booking.status !== this.STATUS.ACTIVE && 
        booking.status !== this.STATUS.COMPLETED) {
      throw new Error('Rental agreement not available');
    }

    const properties = Storage.get(STORAGE_KEYS.PROPERTIES) || [];
    const property = properties.find(p => p.id === booking.propertyId);

    return {
      agreementNumber: `RA-${booking.bookingCode}`,
      generatedAt: new Date().toISOString(),
      property: {
        title: property?.title || booking.propertyTitle,
        address: property?.location || booking.propertyLocation,
        type: property?.type || 'property'
      },
      landlord: {
        name: booking.landlordName,
        id: booking.landlordId
      },
      tenant: {
        name: booking.tenantName,
        email: booking.tenantEmail,
        phone: booking.tenantPhone
      },
      rentalTerms: {
        startDate: booking.startDate,
        endDate: booking.endDate,
        monthlyRent: Math.round(booking.rentAmount / this.getMonthsDiff(booking.startDate, booking.endDate)),
        totalAmount: booking.rentAmount,
        paymentStatus: booking.invoice?.status || 'PENDING'
      },
      terms: [
        'Tenant agrees to pay rent on time as specified in this agreement.',
        'Tenant shall maintain the property in good condition.',
        'Any damages beyond normal wear and tear will be the responsibility of the tenant.',
        'Landlord shall ensure the property is habitable and all amenities are functional.',
        'Either party may terminate this agreement with 30 days written notice.',
        'Security deposit will be refunded within 14 days after lease termination, minus any deductions for damages.'
      ]
    };
  },

  // Helper: Get months difference
  getMonthsDiff(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
    return Math.max(1, months);
  },

  // Get booking statistics for landlord
  async getBookingStats(landlordId) {
    await this.delay(300);
    const bookings = Storage.get('bookings') || [];
    const ownerBookings = bookings.filter(b => b.landlordId === landlordId);

    return {
      total: ownerBookings.length,
      pending: ownerBookings.filter(b => b.status === this.STATUS.PENDING).length,
      approved: ownerBookings.filter(b => b.status === this.STATUS.APPROVED).length,
      active: ownerBookings.filter(b => b.status === this.STATUS.ACTIVE).length,
      completed: ownerBookings.filter(b => b.status === this.STATUS.COMPLETED).length,
      rejected: ownerBookings.filter(b => b.status === this.STATUS.REJECTED).length,
      totalRevenue: ownerBookings
        .filter(b => b.payment?.status === this.PAYMENT_STATUS.COMPLETED)
        .reduce((sum, b) => sum + b.rentAmount, 0)
    };
  }
};
