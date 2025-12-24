# Design Document

## Overview

This document outlines the technical design for a mobile-responsive property listing web application built with HTML and Tailwind CSS. The application provides a complete property discovery and management platform with authentication, property browsing, favorites, ratings, and property creation features.

The design follows a mobile-first approach with a component-based architecture, utilizing Tailwind CSS utility classes for styling and vanilla JavaScript for interactivity. Data persistence uses localStorage for client-side storage with mock API simulation.

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Property Listing App                      │
├─────────────────────────────────────────────────────────────┤
│  Presentation Layer (HTML + Tailwind CSS)                   │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐           │
│  │  Auth   │ │  Home   │ │ Detail  │ │ Create  │           │
│  │ Screens │ │  Page   │ │  Page   │ │Property │           │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘           │
├─────────────────────────────────────────────────────────────┤
│  Component Layer (Reusable UI Components)                   │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐   │
│  │ Cards  │ │ Forms  │ │ Modals │ │ Nav    │ │ Inputs │   │
│  └────────┘ └────────┘ └────────┘ └────────┘ └────────┘   │
├─────────────────────────────────────────────────────────────┤
│  Service Layer (JavaScript Modules)                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │   Auth   │ │ Property │ │ Favorite │ │  Rating  │      │
│  │ Service  │ │ Service  │ │ Service  │ │ Service  │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
├─────────────────────────────────────────────────────────────┤
│  Data Layer (localStorage + Mock Data)                      │
│  ┌──────────────────┐ ┌──────────────────┐                 │
│  │   localStorage   │ │    Mock API      │                 │
│  └──────────────────┘ └──────────────────┘                 │
└─────────────────────────────────────────────────────────────┘
```

### File Structure

```
property-listing-app/
├── index.html              # Entry point / Splash screen
├── pages/
│   ├── login.html          # Login page
│   ├── register.html       # Registration page
│   ├── home.html           # Home page with property listing
│   ├── detail.html         # Property detail page
│   ├── favorites.html      # Favorites page
│   ├── create.html         # Create property page
│   ├── profile.html        # Profile page
│   ├── my-properties.html  # User's properties page
│   └── search.html         # Search & filter page
├── js/
│   ├── app.js              # Main application logic
│   ├── auth.js             # Authentication service
│   ├── property.js         # Property service
│   ├── favorite.js         # Favorite service
│   ├── rating.js           # Rating service
│   ├── storage.js          # localStorage wrapper
│   └── utils.js            # Utility functions
├── css/
│   └── custom.css          # Custom styles (minimal)
├── assets/
│   └── images/             # Static images
└── data/
    └── mock-data.js        # Mock property data
```

## Components and Interfaces

### Core Components

#### 1. Bottom Navigation Component
```html
<!-- Fixed bottom navigation bar -->
<nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 h-16">
  <!-- 4 tabs: Home, Favorites, Add, Profile -->
</nav>
```

**Props/Attributes:**
- `active-tab`: Current active tab identifier

**Behavior:**
- Highlights active tab with blue color
- Navigates to corresponding page on tap
- Shows badge for notifications (optional)

#### 2. Property Card Component
```html
<div class="property-card bg-white rounded-xl shadow-sm overflow-hidden">
  <!-- Image with favorite button -->
  <!-- Property info: title, location, price -->
  <!-- Specifications: beds, baths, area -->
  <!-- Rating display -->
</div>
```

**Props/Attributes:**
- `property-id`: Unique property identifier
- `is-favorited`: Boolean for favorite state

**Events:**
- `click`: Navigate to detail page
- `favorite-toggle`: Add/remove from favorites

#### 3. Rating Modal Component
```html
<div class="rating-modal fixed inset-0 bg-black/50 flex items-center justify-center">
  <div class="bg-white rounded-2xl p-6 mx-4 max-w-sm w-full">
    <!-- Star selector -->
    <!-- Comment textarea -->
    <!-- Submit button -->
  </div>
</div>
```

**Props/Attributes:**
- `property-id`: Property being rated
- `is-open`: Modal visibility state

**Events:**
- `submit`: Save rating
- `close`: Close modal

#### 4. Image Carousel Component
```html
<div class="image-carousel relative overflow-hidden">
  <!-- Image slides -->
  <!-- Navigation dots -->
  <!-- Counter display -->
</div>
```

**Props/Attributes:**
- `images`: Array of image URLs
- `current-index`: Active image index

**Events:**
- `swipe-left`: Next image
- `swipe-right`: Previous image

#### 5. Form Input Component
```html
<div class="form-group">
  <label class="block text-sm font-medium text-gray-700 mb-1">Label</label>
  <input class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
  <span class="error-message text-red-500 text-sm hidden">Error text</span>
</div>
```

**Props/Attributes:**
- `type`: Input type (text, email, password, number)
- `required`: Validation requirement
- `error`: Error message to display

### Service Interfaces

#### AuthService
```javascript
interface AuthService {
  register(userData: UserData): Promise<AuthResult>
  login(email: string, password: string): Promise<AuthResult>
  logout(): void
  isAuthenticated(): boolean
  getCurrentUser(): User | null
}
```

#### PropertyService
```javascript
interface PropertyService {
  getProperties(filters?: FilterOptions): Promise<Property[]>
  getPropertyById(id: string): Promise<Property>
  createProperty(data: PropertyData): Promise<Property>
  updateProperty(id: string, data: PropertyData): Promise<Property>
  deleteProperty(id: string): Promise<void>
  searchProperties(query: string): Promise<Property[]>
}
```

#### FavoriteService
```javascript
interface FavoriteService {
  getFavorites(): Promise<Property[]>
  addFavorite(propertyId: string): Promise<void>
  removeFavorite(propertyId: string): Promise<void>
  isFavorite(propertyId: string): boolean
}
```

#### RatingService
```javascript
interface RatingService {
  getRatings(propertyId: string): Promise<Rating[]>
  addRating(propertyId: string, rating: RatingData): Promise<Rating>
  getAverageRating(propertyId: string): number
}
```

## Data Models

### User Model
```javascript
{
  id: string,
  fullName: string,
  email: string,
  phone: string,
  password: string,  // hashed in real implementation
  avatar: string,
  createdAt: timestamp
}
```

### Property Model
```javascript
{
  id: string,
  title: string,
  description: string,
  price: number,
  location: string,
  type: 'house' | 'villa' | 'apartment' | 'land' | 'commercial',
  bedrooms: number,
  bathrooms: number,
  landArea: number,
  buildingArea: number,
  facilities: string[],
  images: string[],
  ownerId: string,
  averageRating: number,
  totalRatings: number,
  createdAt: timestamp
}
```

### Favorite Model
```javascript
{
  userId: string,
  propertyId: string,
  createdAt: timestamp
}
```

### Rating Model
```javascript
{
  id: string,
  propertyId: string,
  userId: string,
  stars: number,  // 1-5
  comment: string,
  createdAt: timestamp
}
```

### Filter Options Model
```javascript
{
  type: string[],
  minPrice: number,
  maxPrice: number,
  location: string,
  bedrooms: number,
  bathrooms: number,
  facilities: string[]
}
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Registration with valid data creates account
*For any* valid user data (name ≥ 3 chars, valid email format, phone 10-13 digits, password ≥ 8 chars with uppercase and number), submitting the registration form should result in a new user being stored and authentication state being set.
**Validates: Requirements 1.1**

### Property 2: Short passwords are rejected
*For any* password string with length less than 8 characters, the registration form validation should reject the input and prevent form submission.
**Validates: Requirements 1.3**

### Property 3: Password mismatch detection
*For any* two different password strings, when entered as password and confirm password fields, the registration form should display a mismatch validation error.
**Validates: Requirements 1.4**

### Property 4: Invalid email format rejection
*For any* string that does not match a valid email pattern (missing @, missing domain, etc.), the registration form should display an email validation error.
**Validates: Requirements 1.5**

### Property 5: Login authentication round-trip
*For any* registered user with valid credentials, logging in should store an Auth_Token, and that token should allow bypassing the login screen on subsequent app launches.
**Validates: Requirements 2.1, 2.4**

### Property 6: Invalid credentials rejection
*For any* email/password combination that does not match a registered user, the login form should display an authentication error.
**Validates: Requirements 2.2**

### Property 7: Property card displays all required fields
*For any* property in the system, the rendered Property_Card should contain the property's image, title, location, price, bedroom count, bathroom count, area, and rating.
**Validates: Requirements 3.1**

### Property 8: Pagination batch size consistency
*For any* scroll-to-bottom event on the property list, the system should load exactly 10 additional properties (or remaining properties if fewer than 10 exist).
**Validates: Requirements 3.2**

### Property 9: Category filter returns matching properties only
*For any* selected category filter and property list, all displayed properties should have a type matching the selected category.
**Validates: Requirements 3.4**

### Property 10: Property detail displays all required information
*For any* property, the Property_Detail_Page should display the image carousel, title, location, price, specifications (beds, baths, land area, building area), description, facilities list, and owner information.
**Validates: Requirements 4.2**

### Property 11: Image carousel navigation consistency
*For any* property with N images, swiping through the carousel should cycle through indices 0 to N-1, and the counter should always display the correct current index.
**Validates: Requirements 4.3**

### Property 12: Favorite toggle round-trip
*For any* property, adding it to favorites then removing it should result in the property not being in the favorites list, and the favorite state should accurately reflect the current status.
**Validates: Requirements 5.1, 5.2**

### Property 13: Favorites list completeness
*For any* set of favorited properties, navigating to the Favorites tab should display all and only the favorited properties.
**Validates: Requirements 5.3**

### Property 14: Star rating label correspondence
*For any* star selection from 1 to 5, the displayed label should match: 1="Poor", 2="Fair", 3="Good", 4="Very Good", 5="Excellent".
**Validates: Requirements 6.2**

### Property 15: Rating average calculation
*For any* set of ratings submitted for a property, the displayed average rating should equal the arithmetic mean of all rating star values, rounded to one decimal place.
**Validates: Requirements 6.3**

### Property 16: Property form step progression
*For any* valid input data at each step (basic info, specifications, facilities), completing the step should advance to the next step, and all entered data should be preserved.
**Validates: Requirements 7.2, 7.3, 7.4**

### Property 17: Image upload constraints
*For any* image upload action, the system should accept 1-10 images, display thumbnails for all uploaded images, and provide delete functionality for each.
**Validates: Requirements 7.5**

### Property 18: Property creation with valid data
*For any* complete and valid property form data, submitting should create a new property that appears in the property list and user's "My Properties" list.
**Validates: Requirements 7.6**

### Property 19: Property form validation
*For any* property form submission with missing required fields, the system should display validation errors for each missing field and prevent submission.
**Validates: Requirements 7.7**

### Property 20: Touch target accessibility
*For any* interactive element (button, link, icon) in the application, the tap target size should be at least 44x44 pixels.
**Validates: Requirements 8.3**

### Property 21: Search query filtering
*For any* search query string, all returned properties should have either a title or location that contains the query string (case-insensitive).
**Validates: Requirements 9.2**

### Property 22: Multi-criteria filter application
*For any* combination of filter criteria (price range, type, bedrooms, bathrooms, facilities), all displayed properties should satisfy every active filter condition.
**Validates: Requirements 9.4**

### Property 23: User properties ownership
*For any* user viewing "My Properties", all displayed properties should have an ownerId matching the current user's id, and no properties from other users should appear.
**Validates: Requirements 10.2**

### Property 24: Logout clears authentication
*For any* logged-in user who confirms logout, the Auth_Token should be removed from storage and subsequent app launches should show the login screen.
**Validates: Requirements 10.4**

## Error Handling

### Form Validation Errors
| Error Type | Message | Display Location |
|------------|---------|------------------|
| Empty required field | "This field is required" | Below input field |
| Invalid email | "Please enter a valid email address" | Below email input |
| Password too short | "Password must be at least 8 characters" | Below password input |
| Password mismatch | "Passwords do not match" | Below confirm password |
| Email exists | "This email is already registered" | Below email input |
| Invalid credentials | "Invalid email or password" | Top of form |

### Network/API Errors
| Error Type | Message | Action |
|------------|---------|--------|
| Network error | "Network error. Please check your connection." | Show retry button |
| Server error | "Something went wrong. Please try again." | Show retry button |
| Not found | "Property not found" | Navigate back |
| Unauthorized | "Session expired. Please login again." | Navigate to login |

### Error Display Patterns
- Form errors: Red border on input + error message below
- Toast notifications: Bottom of screen, auto-dismiss after 3 seconds
- Modal errors: Error message within modal with dismiss button
- Page-level errors: Full-page error state with retry option

## Testing Strategy

### Testing Framework
- **Unit Testing**: Jest for JavaScript unit tests
- **Property-Based Testing**: fast-check library for JavaScript

### Unit Testing Approach
Unit tests will cover:
- Form validation functions (email, password, required fields)
- Data transformation utilities (price formatting, date formatting)
- Service method behavior with mock data
- Component state management

### Property-Based Testing Approach
Property-based tests will verify:
- All correctness properties defined above
- Each property test will run minimum 100 iterations
- Tests will use fast-check generators for random input generation

**Test Annotation Format:**
Each property-based test must include a comment in this format:
```javascript
// **Feature: property-listing-app, Property {number}: {property_text}**
```

### Test File Structure
```
tests/
├── unit/
│   ├── auth.test.js
│   ├── property.test.js
│   ├── favorite.test.js
│   ├── rating.test.js
│   └── validation.test.js
├── property/
│   ├── auth.property.test.js
│   ├── property.property.test.js
│   ├── favorite.property.test.js
│   ├── rating.property.test.js
│   └── filter.property.test.js
└── generators/
    ├── user.generator.js
    ├── property.generator.js
    └── rating.generator.js
```

### Generator Strategy
Custom generators for:
- **User data**: Valid names, emails, phone numbers, passwords
- **Property data**: Titles, descriptions, prices, locations, specifications
- **Rating data**: Star values (1-5), comments
- **Filter combinations**: Price ranges, types, bedroom/bathroom counts

### Test Coverage Goals
- All validation rules covered by property tests
- All CRUD operations covered by unit tests
- All filter/search logic covered by property tests
- Edge cases (empty states, boundary values) covered explicitly
