# Property App - Design Specifications & Workflow
## Complete UI/UX Reference for HTML & Tailwind CSS Implementation

---

## 📋 Table of Contents

1. Project Overview
2. Design System & Style Guide
3. Complete User Flow Diagram
4. Screen Wireframes & Specifications
5. Component Library Specifications
6. Responsive Design Guidelines
7. Animation & Interaction Patterns
8. Data Flow & State Management
9. Implementation Guidelines

---

## 🎯 1. Project Overview

### Application Purpose
Aplikasi mobile-responsive untuk listing, pencarian, dan booking properti real estate dengan fitur favorit, rating, dan AI price prediction.

### Target Users
- Property seekers (pencari properti)
- Property owners (pemilik properti)
- Real estate agents

### Core Value Proposition
Platform all-in-one untuk menemukan, membandingkan, dan memesan properti dengan mudah dan cepat.

---

## 🎨 2. Design System & Style Guide

### Color Palette

**Primary Colors**
- Primary Blue: Biru cerah untuk action buttons dan links
- Primary Dark: Biru gelap untuk headers
- Primary Light: Biru muda untuk backgrounds

**Secondary Colors**
- Purple: Untuk highlights dan special features
- Purple Dark: Untuk hover states
- Purple Light: Untuk subtle backgrounds

**Neutral Colors**
- Dark Gray: Untuk teks utama
- Medium Gray: Untuk teks sekunder
- Light Gray: Untuk backgrounds
- White: Untuk cards dan containers

**Status Colors**
- Green: Success messages, available status
- Yellow: Warning messages, pending status
- Red: Error messages, sold status
- Blue: Info messages

### Typography Scale

**Headings**
- H1: Extra large, bold - untuk page titles
- H2: Large, bold - untuk section titles
- H3: Medium large, semibold - untuk card titles
- H4: Medium, semibold - untuk subsections

**Body Text**
- Large: Untuk emphasized text
- Regular: Untuk body content
- Small: Untuk captions dan labels
- Extra Small: Untuk timestamps dan metadata

### Spacing System
- Extra Small: 4px - untuk tight spacing
- Small: 8px - untuk compact elements
- Medium: 16px - untuk standard spacing
- Large: 24px - untuk section spacing
- Extra Large: 32px - untuk major sections
- 2X Large: 48px - untuk page sections
- 3X Large: 64px - untuk hero sections

### Border Radius Scale
- Small: Subtle rounding untuk inputs
- Medium: Standard rounding untuk buttons
- Large: Pronounced rounding untuk cards
- Extra Large: Heavy rounding untuk images
- Full: Circular untuk avatars and badges

### Shadow Depth
- Subtle: Untuk hoverable items
- Low: Untuk elevated cards
- Medium: Untuk modals and dropdowns
- High: Untuk important popups
- Floating: Untuk fixed elements

---

## 🔄 3. Complete User Flow Diagram

### Initial Flow
```
App Launch
    ↓
Splash Screen (2 seconds)
    ↓
Check Authentication
    ↓
┌────────┴────────┐
│                 │
No Token      Has Token
│                 │
↓                 ↓
Authentication   Home Page
Pages
```

### Authentication Flow
```
Login/Register Choice
    ↓
┌────────┴────────┐
│                 │
Login         Register
│                 │
│                 ↓
│            Enter Details
│                 ↓
│            Validation
│                 │
└────────┬────────┘
         ↓
    API Call
         ↓
┌────────┴────────┐
│                 │
Success        Error
│                 │
↓                 ↓
Save Token   Show Message
↓            Return to Form
Home Page
```

### Main Navigation Flow
```
Bottom Navigation (4 Tabs)
├── Home Tab
│   ├── Property List View
│   ├── Search & Filter
│   └── Property Detail
│       ├── View Images
│       ├── Add to Favorite
│       ├── Submit Rating
│       └── Book Property (optional)
│
├── Favorites Tab
│   ├── Favorited Properties List
│   ├── Remove from Favorites
│   └── Go to Property Detail
│
├── Add Property Tab
│   ├── Fill Property Form
│   ├── Upload Images
│   ├── Submit Property
│   └── View Created Property
│
└── Profile Tab
    ├── View Profile Info
    ├── My Properties List
    ├── My Bookings List (optional)
    ├── Settings
    │   ├── Edit Profile
    │   ├── Change Password
    │   ├── Theme Toggle (optional)
    │   └── Language (optional)
    └── Logout
```

### Property Interaction Flow
```
Property Card
    ↓
Click/Tap
    ↓
Property Detail Page
    ↓
User Actions:
├── View Full Images (Carousel)
├── Add/Remove Favorite
│   ↓
│   Update State → API Call → Refresh Icon
│
├── Submit Rating
│   ↓
│   Open Rating Modal → Select Stars → Add Comment → Submit → Show Success
│
├── Contact Owner
│   ↓
│   Show Owner Contact Info → Call/WhatsApp Option
│
└── Book Property (optional)
    ↓
    Select Dates → Calculate Price → Enter Guest Info → Confirm Booking → Payment → Success
```

### Create Property Flow
```
Add Property Button
    ↓
Create Property Form
    ↓
Step 1: Basic Info
├── Title
├── Description
├── Price
└── Location
    ↓
Step 2: Specifications
├── Property Type
├── Bedrooms
├── Bathrooms
├── Land Area
└── Building Area
    ↓
Step 3: Facilities
└── Select Multiple Facilities (checkboxes)
    ↓
Step 4: Images
├── Pick from Gallery
├── Take Photo
└── Preview & Delete
    ↓
Review All Data
    ↓
Submit → API Call with Multipart
    ↓
┌────────┴────────┐
│                 │
Success        Error
│                 │
↓                 ↓
Show Success   Show Error
Message        Allow Retry
↓
Navigate to
Property Detail
```

### Search & Filter Flow
```
Home Page
    ↓
Search Bar (Tap)
    ↓
Search Screen
├── Enter Keywords
├── Recent Searches
└── Search Suggestions
    ↓
Filter Button (Tap)
    ↓
Filter Modal
├── Price Range Slider
├── Location Dropdown
├── Property Type Checkboxes
├── Bedrooms Selection
├── Bathrooms Selection
└── Facilities Checkboxes
    ↓
Apply Filters
    ↓
Filtered Results
    ↓
Clear Filters Option
```

---

## 📱 4. Screen Wireframes & Specifications

### Screen 1: Splash Screen

**Purpose:** Brand introduction dan initial app loading

**Layout Description:**
- Full screen dengan gradient background (blue to purple)
- App logo centered di tengah layar
- App name "Property Finder" below logo
- Tagline "Find Your Dream Home" 
- Loading spinner di bagian bawah
- Auto navigate setelah 2 detik

**Visual Elements:**
- Logo icon: House/building symbol
- Gradient: Diagonal dari top-left (blue) ke bottom-right (purple)
- Loading spinner: Circular, white color, smooth rotation

**Spacing:**
- Logo size: 96px x 96px
- Space between logo and text: 32px
- Space between tagline and spinner: 48px

---

### Screen 2: Login Screen

**Purpose:** User authentication untuk akses aplikasi

**Header Section:**
- Back button (top-left corner)
- Large title: "Welcome Back! 👋"
- Subtitle: "Login to continue"

**Form Section:**
- Email input field
  - Label: "Email"
  - Placeholder: "Enter your email"
  - Type: email
  - Validation: Required, valid email format
  
- Password input field
  - Label: "Password"
  - Placeholder: "Enter your password"
  - Type: password (toggleable)
  - Show/hide password icon (eye icon)
  - Validation: Required, min 8 characters

- Forgot password link (aligned right)

**Action Section:**
- Primary login button (full width, blue background)
- Divider line with "OR" text in center
- Secondary text: "Don't have an account?"
- Register link (blue, underlined on hover)

**States:**
- Default: All fields empty
- Focused: Blue border on active field
- Error: Red border + error message below field
- Loading: Button disabled, spinner inside button
- Success: Navigate to home page

**Error Messages:**
- "Please enter a valid email address"
- "Password must be at least 8 characters"
- "Invalid email or password"
- "Network error, please try again"

---

### Screen 3: Register Screen

**Purpose:** New user account creation

**Header Section:**
- Back button (top-left corner)
- Large title: "Create Account 🎉"
- Subtitle: "Sign up to get started"

**Form Section:**
- Full Name input
  - Label: "Full Name"
  - Placeholder: "Enter your full name"
  - Validation: Required, min 3 characters

- Email input
  - Label: "Email"
  - Placeholder: "Enter your email"
  - Validation: Required, valid email, unique

- Phone Number input
  - Label: "Phone Number"
  - Placeholder: "+62 812-3456-7890"
  - Validation: Required, numeric, 10-13 digits

- Password input
  - Label: "Password"
  - Placeholder: "Create a strong password"
  - Password strength indicator (weak/medium/strong)
  - Validation: Required, min 8 char, 1 uppercase, 1 number

- Confirm Password input
  - Label: "Confirm Password"
  - Placeholder: "Re-enter your password"
  - Validation: Required, must match password

- Terms & Conditions checkbox
  - Text: "I agree to Terms & Privacy Policy"
  - Links: Clickable terms and privacy text

**Action Section:**
- Primary register button (full width)
- Text: "Already have an account?"
- Login link

**Validation Flow:**
- Real-time validation saat user mengetik
- Show checkmark icon when field valid
- Show error icon when field invalid
- Disable submit button until all valid
- Show password strength indicator

---

### Screen 4: Home Page (Property Listing)

**Purpose:** Main dashboard untuk browse properties

**Header Section:**
- App logo/title: "Property Finder"
- Profile avatar (top-right, clickable)
- Greeting text: "Hello, [Name]! 👋"
- Subtext: "Find your dream property"

**Search Section:**
- Search bar (prominent, with search icon)
- Placeholder: "Search properties..."
- On tap: Navigate to search screen

**Category Filter Section:**
- Horizontal scrollable chips
- Categories: All, House, Villa, Apartment, Land, Commercial
- Active category: Filled blue background
- Inactive: White background with border

**Property Grid/List Section:**
- Toggle view button (grid/list icon)
- Property cards in 2-column grid

**Property Card Components:**
- Image thumbnail (16:9 aspect ratio)
- Favorite icon (top-right of image, heart outline/filled)
- Property type badge (top-left: House/Villa/etc)
- Property title (bold, 2 lines max, ellipsis)
- Location (icon + text, 1 line, gray color)
- Price (large, bold, blue color, formatted)
- Specifications row:
  - Bedroom icon + number
  - Bathroom icon + number
  - Area icon + size
- Rating stars + count
- Divider line
- View details link/button

**Loading States:**
- Skeleton cards while loading
- Shimmer animation effect
- Show 6 skeleton cards

**Empty State:**
- Illustration/icon
- Message: "No properties found"
- Subtitle: "Try adjusting your filters"
- Reset button

**Infinite Scroll:**
- Load 10 properties initially
- Load more when scrolled to bottom
- Loading indicator at bottom

**Pull to Refresh:**
- Pull down gesture to refresh data
- Loading spinner at top
- Smooth animation

**Bottom Navigation:**
- 4 tabs with icons and labels:
  1. Home (house icon)
  2. Favorites (heart icon)
  3. Add (plus icon in circle)
  4. Profile (user icon)
- Active tab: Blue color
- Inactive: Gray color

---

### Screen 5: Property Detail Page

**Purpose:** Comprehensive property information view

**Header Section:**
- Back button (top-left)
- Share button (top-right)
- Favorite button (heart icon, filled if favorited)

**Image Section:**
- Full-width image carousel/slider
- Image counter: "1 / 5"
- Swipe left/right to navigate
- Dot indicators at bottom
- Tap to view fullscreen gallery

**Main Info Section:**
- Property title (large, bold)
- Location (icon + full address)
- Price (extra large, blue, bold)
- Price per sqm (small, gray)

**Quick Stats Row:**
- 4 columns with icons:
  1. Bedrooms (bed icon + number)
  2. Bathrooms (bath icon + number)
  3. Land Area (land icon + sqm)
  4. Building Area (building icon + sqm)

**Rating & Review Section:**
- Star rating (large stars)
- Average rating number (e.g., 4.5)
- Total reviews count
- "See all reviews" link
- Add rating button (if not rated)

**Description Section:**
- Section title: "Description"
- Property description text (expandable)
- "Read more" link if text is long
- Show full text when expanded

**Facilities Section:**
- Section title: "Facilities"
- Grid of facility chips/badges:
  - Parking
  - Swimming Pool
  - Garden
  - WiFi
  - Security
  - Gym
  - etc.
- Each chip: icon + label

**Location Section:**
- Section title: "Location"
- Map preview (static or interactive)
- Full address text
- "Open in maps" button
- Nearby places (optional):
  - Schools
  - Hospitals
  - Shopping centers

**Owner Info Section:**
- Owner avatar
- Owner name
- Owner rating
- Verified badge (if applicable)
- Contact buttons:
  - Call button (phone icon)
  - WhatsApp button (WA icon)
  - Message button (chat icon)

**Action Buttons (Fixed at Bottom):**
- Two buttons side by side:
  1. Contact Owner (outline button)
  2. Book Now (filled blue button)
- Or if booking not implemented:
  1. Favorite (outline)
  2. Contact Owner (filled)

**Related Properties Section:**
- Section title: "Similar Properties"
- Horizontal scrollable list
- Property cards (smaller version)
- Show 5-6 similar properties

---

### Screen 6: Favorites Page

**Purpose:** Display user's saved properties

**Header:**
- Title: "My Favorites"
- Sort/filter button (optional)

**Content Area:**
- List of favorited properties
- Same card design as home page
- Swipe left to reveal delete button
- Or tap heart icon to remove

**Empty State:**
- Heart icon (outline, large)
- Message: "No favorites yet"
- Subtitle: "Start exploring and save properties you like"
- Browse button → navigate to home

**Features:**
- Pull to refresh
- Remove from favorites (confirm modal)
- Tap card to view details
- Show remove animation

---

### Screen 7: Create Property Page

**Purpose:** Form untuk list property baru

**Header:**
- Title: "Add New Property"
- Close/back button
- Progress indicator (Step 1 of 4)

**Form Layout (Scrollable):**

**Step 1: Basic Information**
- Property Title input
  - Placeholder: "e.g., Modern Villa in Bali"
  - Max 100 characters
  
- Description textarea
  - Placeholder: "Describe your property..."
  - Min 50, max 500 characters
  - Character counter
  
- Price input
  - Currency: IDR
  - Number formatter (add comma separators)
  - Placeholder: "e.g., 5,000,000,000"
  
- Location input
  - Text field or location picker
  - Placeholder: "City, Province"
  - Optional: Map marker

**Step 2: Property Details**
- Property Type dropdown
  - Options: House, Villa, Apartment, Land, Commercial
  
- Number of Bedrooms
  - Number stepper (+/- buttons)
  - Range: 1-10+
  
- Number of Bathrooms
  - Number stepper
  - Range: 1-10+
  
- Land Area input
  - Number input
  - Unit: sqm
  - Placeholder: "e.g., 500"
  
- Building Area input
  - Number input
  - Unit: sqm
  - Placeholder: "e.g., 300"

**Step 3: Facilities**
- Multi-select checkboxes grid:
  - Parking
  - Swimming Pool
  - Garden
  - WiFi
  - Security 24/7
  - Gym
  - Playground
  - CCTV
  - (8-12 options)

**Step 4: Property Images**
- Image upload area
- Multiple image selection
- Display modes:
  - Empty state: Upload icon + text
  - With images: Grid of thumbnails
- Features:
  - Add more images button
  - Delete image button (X on thumbnail)
  - Reorder images (drag)
  - Set cover image (star icon)
  - Max 10 images
  - Preview before upload

**Image Upload Options:**
- Take Photo (camera button)
- Choose from Gallery (gallery button)

**Bottom Actions:**
- Cancel button (outline)
- Continue/Submit button (filled)
- Validation: Show errors inline
- Loading state during submission

**Success Modal:**
- Checkmark animation
- Message: "Property listed successfully!"
- View property button
- Add another button

---

### Screen 8: Search & Filter Page

**Purpose:** Advanced search dengan multiple filters

**Search Section:**
- Search input (auto-focus)
- Clear button
- Search button or auto-search on type

**Recent Searches:**
- List of recent search terms
- Tap to search again
- Clear all button

**Filter Section:**
- Filter chips (active filters shown)
- Clear all filters button

**Filter Modal/Panel:**
- Modal overlay atau slide-up panel

**Price Range:**
- Dual range slider
- Min and max input fields
- Preset buttons: <1B, 1-3B, 3-5B, >5B

**Location Filter:**
- Dropdown or search input
- Popular locations list
- Province grouping

**Property Type:**
- Checkbox group
- Options: House, Villa, Apartment, Land

**Bedrooms:**
- Chips: Any, 1, 2, 3, 4, 5+
- Single select

**Bathrooms:**
- Chips: Any, 1, 2, 3, 4+
- Single select

**Facilities:**
- Checkbox list
- Multiple selection allowed

**Action Buttons:**
- Reset filters (outline)
- Apply filters (filled)

**Results Count:**
- "Found 45 properties"
- Update real-time as filters change

---

### Screen 9: Profile Page

**Purpose:** User account management

**Header Section:**
- Cover image or gradient background
- Profile avatar (large, centered)
- Edit photo button (camera icon overlay)
- User name
- Email address
- Member since date

**Stats Row:**
- 3 columns:
  1. Properties Listed
  2. Favorites
  3. Bookings (optional)

**Menu List:**
- My Properties
  - Icon + label + arrow
  - Badge: count of properties
  
- My Bookings (optional)
  - Icon + label + arrow
  - Badge: active bookings count
  
- Favorites
  - Icon + label + arrow
  
- Edit Profile
  - Icon + label + arrow
  
- Settings
  - Icon + label + arrow
  - Sub-items:
    - Notifications
    - Privacy
    - Language
    - Theme (Dark/Light)
  
- Help & Support
  - Icon + label + arrow
  
- About
  - Icon + label + arrow

**Logout Section:**
- Logout button (red outline)
- Confirmation modal before logout

---

### Screen 10: My Properties Page

**Purpose:** Manage user's listed properties

**Header:**
- Title: "My Properties"
- Add new property button

**Tabs:**
- Active (published properties)
- Pending (under review)
- Sold (marked as sold)

**Property Cards:**
- Similar to home page cards
- Additional elements:
  - Status badge
  - Edit button
  - Delete button
  - Mark as sold toggle
  - View count
  - Favorite count

**Actions:**
- Edit property → Open edit form
- Delete property → Confirm modal
- View property → Detail page
- Boost/promote (optional)

**Empty States:**
- For each tab
- Illustration + message
- Add property button

---

### Screen 11: Rating Modal

**Purpose:** Submit rating untuk property

**Modal Layout:**
- Semi-transparent overlay
- Card in center (or bottom sheet)

**Modal Content:**
- Title: "Rate this property"
- Star rating selector (1-5 stars)
  - Tap star to select
  - Selected stars: filled gold
  - Unselected: outline gray
  - Label under stars: "Tap to rate"

**Rating Labels:**
- 1 star: "Poor"
- 2 stars: "Fair"
- 3 stars: "Good"
- 4 stars: "Very Good"
- 5 stars: "Excellent"

**Comment Section:**
- Textarea for review
- Placeholder: "Share your experience..."
- Optional field
- Max 500 characters
- Character counter

**Actions:**
- Cancel button
- Submit button (disabled until rating selected)

**Success Feedback:**
- Close modal
- Show success toast
- Update property detail page rating

---

### Screen 12: Booking Flow (Optional)

**Step 1: Date Selection**
- Calendar picker
- Select check-in and check-out dates
- Highlight unavailable dates
- Show minimum stay requirement
- Calculate nights and total price

**Step 2: Guest Information**
- Number of guests (stepper)
- Primary guest name
- Phone number
- Email address
- Special requests (textarea)

**Step 3: Review Booking**
- Property summary card
- Dates summary
- Guest count
- Price breakdown:
  - Price per night
  - Number of nights
  - Subtotal
  - Service fee
  - Total price
- Terms checkbox

**Step 4: Payment (UI Only)**
- Payment method selection:
  - Bank Transfer
  - Credit Card
  - E-Wallet
- Payment instruction
- Upload proof button

**Step 5: Confirmation**
- Success animation
- Booking code
- Booking details
- Download receipt button
- View booking button

---

## 🧩 5. Component Library Specifications

### Button Components

**Primary Button:**
- Full width or auto width
- Background: Blue 500
- Text: White, bold, center aligned
- Padding: 12px vertical, 24px horizontal
- Border radius: Large
- Hover: Blue 600
- Active: Blue 700
- Disabled: Gray 300, cursor not-allowed
- Loading: Spinner inside, text hidden

**Secondary Button:**
- Border: 2px blue
- Background: White
- Text: Blue, bold
- Same padding as primary
- Hover: Blue 50 background

**Icon Button:**
- Square or circular
- Padding: 8px
- Hover: Gray background
- Common uses: back, share, favorite

**Floating Action Button (FAB):**
- Circular, large
- Blue background
- White icon (plus)
- Fixed position bottom-right
- Shadow: Large
- Hover: Lift effect

### Input Components

**Text Input:**
- Full width
- Border: 1px gray 300
- Border radius: Medium
- Padding: 12px 16px
- Font size: Base
- Focus: Blue border, blue ring
- Error: Red border, red ring
- Success: Green border
- Disabled: Gray background

**Search Input:**
- Same as text input
- Search icon prefix
- Clear button suffix
- Rounded corners: Full on left

**Textarea:**
- Multi-line text input
- Min height: 100px
- Resizable: Vertical only
- Character counter at bottom-right

**Number Input:**
- Text input with number formatting
- Stepper buttons (+ and -)
- Min and max values

**Dropdown/Select:**
- Similar to text input
- Dropdown arrow icon
- Dropdown menu:
  - White background
  - Shadow: Medium
  - Max height: 250px
  - Scrollable
  - Hover: Gray background per item

**Checkbox:**
- Square, 20px
- Border: Gray 400
- Checked: Blue background, white checkmark
- Label: Right side, clickable

**Radio Button:**
- Circular, 20px
- Border: Gray 400
- Selected: Blue background, white dot center
- Label: Right side

**Toggle/Switch:**
- Rounded track
- Circular knob
- Off: Gray background
- On: Blue background
- Smooth slide animation

### Card Components

**Property Card:**
- White background
- Shadow: Small
- Border radius: Large
- Padding: 0 (image full width)
- Hover: Lift effect, shadow medium
- Content padding: 16px

**Info Card:**
- White background
- Border: 1px gray 200
- Border radius: Medium
- Padding: 16px
- Icon or image left side
- Content right side

**Stats Card:**
- Gradient or solid background
- Icon top or left
- Number large and bold
- Label small below

### Navigation Components

**Bottom Navigation Bar:**
- Fixed at bottom
- Height: 60px
- Background: White
- Border top: 1px gray 200
- 4 items evenly spaced
- Active item: Blue color
- Icon above label
- Smooth transition

**Tab Bar:**
- Horizontal tabs
- Underline for active tab
- Text color: Gray for inactive, Blue for active
- Smooth slide animation

**Breadcrumb:**
- Horizontal path
- Separator: / or >
- Links clickable except last
- Overflow: Ellipsis on mobile

### Modal/Overlay Components

**Modal:**
- Overlay: Semi-transparent black
- Card: Centered, white background
- Max width: 500px
- Padding: 24px
- Border radius: Large
- Close button: Top-right

**Bottom Sheet:**
- Slide up from bottom
- Rounded top corners
- Drag handle at top
- Can be dismissible by swipe down

**Toast/Snackbar:**
- Fixed position bottom or top
- Auto dismiss: 3 seconds
- Color based on type:
  - Success: Green
  - Error: Red
  - Warning: Yellow
  - Info: Blue
- Icon + message + close button

### Loading Components

**Spinner:**
- Circular rotating border
- Blue color
- Sizes: small (16px), medium (32px), large (48px)

**Skeleton Loader:**
- Gray background with shimmer
- Matches content layout
- Animate: Shimmer left to right

**Progress Bar:**
- Horizontal bar
- Fill: Blue
- Background: Gray 200
- Show percentage text

### Image Components

**Avatar:**
- Circular or rounded
- Sizes: XS (24px), S (32px), M (40px), L (64px), XL (96px)
- Placeholder: Initials or icon
- Border: Optional

**Image Carousel:**
- Full width container
- Images: 16:9 aspect ratio
- Navigation: Arrows or dots
- Swipeable on mobile
- Counter: 1/5 display

**Gallery Grid:**
- Grid layout: 2 or 3 columns
- Square thumbnails
- Hover: Overlay with zoom icon
- Click: Open fullscreen

### Badge Components

**Status Badge:**
- Small pill shape
- Padding: 4px 12px
- Font size: Extra small
- Colors:
  - Available: Green
  - Pending: Yellow
  - Sold: Red
  - Featured: Purple

**Notification Badge:**
- Small circle
- Position: Top-right of icon
- Red background
- White number
- Min width to contain number

### Icon Components

**Standard Icons:**
- Size: 20px or 24px
- Stroke width: 2px
- Color: Inherit from parent
- Common icons needed:
  - Home, Heart, Plus, User (navigation)
  - Search, Filter, Sort
  - Bed, Bath, Area, Location
  - Star, Phone, Message, Share
  - Camera, Gallery, Close, Check
  - Arrow left, Arrow right, Chevron down

---

## 📐 6. Responsive Design Guidelines

### Breakpoints

**Mobile (Default):**
- Width: 320px - 767px
- Single column layout
- Full width components
- Stack elements vertically
- Bottom navigation
- Hamburger menu

**Tablet:**
- Width: 768px - 1023px
- 2-column grid for properties
- Side-by-side forms
- Larger images
- Tab navigation instead of bottom bar

**Desktop:**
- Width: 1024px+
- 3-column grid for properties
- Max width container: 1280px
- Centered content
- Top navigation bar
- Sidebar for filters (optional)

### Mobile-First Approach
- Design for mobile first
- Add complexity for larger screens
- Use min-width media queries
- Touch-friendly tap targets (min 44px)

### Grid System
- 12-column grid
- Gutter: 16px on mobile, 24px on desktop
- Container padding: 16px mobile, 24px tablet, 32px desktop

### Typography Responsive
- Base font size: 16px
- Scale up on larger screens
- Line height: 1.5 for body, 1.2 for headings
- Max line length: 60-80 characters

### Image Responsive
- Use aspect ratio boxes
- Serve appropriately sized images
- Lazy loading for images below fold
- WebP format with fallback

---

## ✨ 7. Animation & Interaction Patterns

### Page Transitions
- Duration: 300ms
- Easing: ease-in-out
- Types:
  - Slide from right (forward navigation)
  - Slide to right (back navigation)
  - Fade in (modals)
  - Slide up (bottom sheets)

### Micro-interactions

**Button Press:**
- Scale down: 0.95
- Duration: 100ms
- Spring back

**Card Hover:**
- Lift: translateY(-4px)
- Shadow increase
- Duration: 200ms

**Icon Animations:**
- Heart fill: Scale up then normal
- Star rating: Bounce on select
- Loading spin: Continuous rotation

**Form Feedback:**
- Success: Green checkmark fade in
- Error: Red shake animation
- Loading: Spinner in button

### Scroll Animations
- Fade in on scroll into view
- Stagger animation for list items
- Parallax for hero images (optional)

### Loading States
- Skeleton screens: Shimmer animation
- Spinners: Smooth rotation
- Progress bar: Fill animation
- Lazy load images: Blur-up effect

### Gesture Interactions
- Swipe left: Delete or action reveal
- Swipe right: Back or action reveal
- Pull down: Refresh
- Pinch zoom: Image gallery
- Long press: Context menu

---

## 🔄 8. Data Flow & State Management

### Authentication State
- User logged in: token saved, show main app
- User logged out: token cleared, show auth screens
- Token expired: Auto logout, redirect to login
- Persist: Save to local storage

### Property List State
- Loading: Show skeleton
- Success: Display properties
- Error: Show error message with retry
- Empty: Show empty state
- Pagination: Track current page, load more

### Property Detail State
- Loading: Show loading spinner
- Success: Display full details
- Error: Show error with back button
- Not found: Show 404 message

### Favorite State
- Local state: Quick UI update
- Sync with API: