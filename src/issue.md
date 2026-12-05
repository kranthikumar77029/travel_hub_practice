# PROJECT: TRAVELHUB – COMPLETE TOURISM MANAGEMENT PLATFORM

Act as a Senior UI/UX Designer, Senior React Developer, and Frontend Architect.

Your task is to design and develop a complete, modern, professional, responsive tourism and travel management web application named **TravelHub**.

Do not create just a landing page. Build a complete multi-page application with separate Customer and Admin portals.

First inspect the existing project structure. If a React project already exists, preserve its existing configuration and reuse suitable dependencies. If the project is empty, initialize a React + Vite application using JavaScript.

# 1. TECHNOLOGY STACK

Use the following technologies:

- React.js
- JavaScript (not TypeScript)
- Vite
- React Router DOM
- Redux Toolkit for application state where appropriate
- Axios for future API integration
- CSS Modules or organized reusable CSS
- Lucide React for icons
- Recharts for dashboard charts

Do not introduce unnecessary libraries.

For this first phase, use realistic mock data and local frontend state. Do not create a backend or connect to APIs yet.

Keep the application architecture ready for future FastAPI integration.

# 2. BRANDING AND DESIGN SYSTEM

Application name: TravelHub

Design a premium, modern travel booking experience.

Visual direction:
- Modern tourism website
- Clean and elegant interface
- High-quality destination photography
- Professional card-based layouts
- Consistent spacing and typography
- Attractive but simple animations
- Clear navigation
- Excellent user experience

Color palette:

Primary: #1769AA
Secondary: #38A8E8
Accent: #FF9F43
Background: #F7F9FC
Surface: #FFFFFF
Primary Text: #172B4D
Secondary Text: #667085
Success: #16A34A
Warning: #F59E0B
Error: #DC2626

Typography:
Use Inter or Poppins.

Design rules:
- Use consistent 8px spacing principles.
- Use consistent border radius.
- Use subtle shadows.
- Maintain proper visual hierarchy.
- Avoid unnecessary gradients.
- Avoid overcrowded layouts.
- Ensure good contrast and accessibility.
- Use reusable design tokens.
- Maintain consistent button, input, card, modal and table styles.

# 3. APPLICATION STRUCTURE

Create two independent portals:

A. Customer Portal
B. Admin Portal

Use React Router for navigation.

Suggested routes:

CUSTOMER:
- /
- /packages
- /packages/:id
- /booking/:id
- /booking-confirmation/:id
- /login
- /register
- /customer/dashboard
- /customer/bookings
- /customer/wishlist
- /customer/profile
- /customer/notifications

ADMIN:
- /admin/login
- /admin/dashboard
- /admin/packages
- /admin/packages/create
- /admin/packages/edit/:id
- /admin/destinations
- /admin/hotels
- /admin/transport
- /admin/meals
- /admin/sightseeing
- /admin/bookings
- /admin/customers
- /admin/payments
- /admin/reviews
- /admin/reports
- /admin/settings

Create separate layouts for Customer and Admin.

# 4. CUSTOMER PORTAL UI

## A. Homepage

Create a visually attractive homepage.

Header:
- TravelHub logo
- Home
- Explore Packages
- Destinations
- About Us
- Contact
- Login
- Register

Hero section:
- Large scenic destination background image.
- Heading: "Discover Your Next Adventure"
- Supporting description.
- Search panel with destination, travel date and travellers.
- Explore Packages button.

Other sections:
- Popular Destinations
- Featured Tour Packages
- Best-Selling Packages
- Why Choose TravelHub
- Special Offers
- Customer Testimonials
- Newsletter
- Footer

## B. Explore Packages

Create a responsive package listing page.

Include:
- Search by destination
- Filter by price
- Filter by duration
- Filter by travel date
- Filter by category
- Sorting options

Display package cards with:
- Destination image
- Package name
- Destination
- Duration
- Price per person in INR
- Rating
- Available dates
- View Details button

Use a clean 3-column desktop grid.

## C. Package Details

Create a complete package details page.

Include:
- Image gallery
- Package title
- Destination
- Duration
- Rating
- Description
- Day-wise itinerary
- Hotel details
- Room information
- Transportation details
- Food and meals
- Sightseeing locations
- Inclusions
- Exclusions
- Cancellation policy
- Customer reviews

Add a sticky booking panel on desktop with:
- Price per person
- Travel date
- Adults
- Children
- Total price
- Book Now button

## D. Booking Flow

Create a professional multi-step booking process.

Step 1: Travel date and traveller selection.

Step 2: Customer details and traveller information.

Step 3: Booking summary.

Step 4: Payment interface (UI only; do not process real payments).

Step 5: Booking confirmation with booking ID and invoice download UI.

Display progress indicators between steps.

## E. Customer Dashboard

Create a customer dashboard with a sidebar.

Navigation:
- Dashboard
- Explore Packages
- My Bookings
- Wishlist
- Notifications
- My Reviews
- Profile Settings
- Logout

Dashboard content:
- Welcome message
- Total bookings
- Upcoming trips
- Completed trips
- Cancelled bookings
- Recent bookings
- Upcoming trip cards

## F. My Bookings

Display booking information with:
- Booking ID
- Package
- Destination
- Travel date
- Number of travellers
- Amount
- Payment status
- Booking status

Provide View Details, Download Invoice and Cancel Booking actions where applicable.

# 5. ADMIN PORTAL UI

The admin portal must look like a professional enterprise SaaS dashboard.

Layout:
- Dark navy sidebar
- White/light gray workspace
- Top navigation bar
- Breadcrumbs
- Page titles
- Responsive sidebar
- Reusable KPI cards
- Professional tables
- Charts and analytics

Admin sidebar:

- Dashboard
- Packages
- Destinations
- Hotels
- Transportation
- Meals & Food
- Sightseeing
- Bookings
- Customers
- Payments
- Reviews
- Offers & Coupons
- Reports & Analytics
- Settings
- Logout

## A. Admin Dashboard

KPI cards:
- Total Packages
- Active Packages
- Total Customers
- Total Bookings
- Pending Bookings
- Total Revenue

Charts:
- Monthly Revenue
- Monthly Bookings
- Booking Status Distribution
- Popular Destinations

Additional sections:
- Recent Bookings
- Upcoming Trips
- Recent Customers
- Top Performing Packages

Use Recharts with realistic sample data.

## B. Package Management

Create a complete package management screen.

Features:
- Add New Package
- Search
- Destination filter
- Status filter
- Price filter
- Pagination

Table columns:
- Image
- Package Name
- Destination
- Duration
- Price
- Capacity
- Status
- Created Date
- Actions

Actions:
- View
- Edit
- Delete
- Publish/Unpublish

## C. Create/Edit Package

This is a very important feature.

Create a professional multi-step form with clearly separated sections.

Section 1: Basic Information
- Package Name
- Destination
- Short Description
- Detailed Description
- Category
- Duration
- Image Upload UI

Section 2: Pricing and Availability
- Adult Price
- Child Price
- Maximum Travellers
- Available Dates
- Booking Start Date
- Booking End Date

Section 3: Hotel Details
- Hotel Name
- Hotel Location
- Room Type
- Number of Nights
- Facilities

Section 4: Transportation
- Transport Type
- Vehicle Type
- Pickup Location
- Drop-off Location
- Transportation Description

Section 5: Meals
- Breakfast
- Lunch
- Dinner
- Additional Food Details

Section 6: Sightseeing
Allow adding multiple sightseeing locations dynamically.

Section 7: Day-wise Itinerary
Allow the admin to dynamically add and remove multiple itinerary days.

Each day must contain:
- Day Number
- Title
- Description
- Activities
- Places to Visit
- Meals
- Accommodation

Section 8: Inclusions and Exclusions
Allow dynamic adding and removing of items.

Section 9: Cancellation and Refund Policy

Final actions:
- Save as Draft
- Preview
- Publish Package

Make the form user-friendly. Do not place every field in one long, overwhelming screen.

## D. Booking Management

Create booking management with:
- Booking statistics
- Search
- Date filters
- Package filters
- Status filters

Table columns:
- Booking ID
- Customer
- Package
- Travel Date
- Travellers
- Amount
- Payment Status
- Booking Status
- Actions

Actions:
- View
- Confirm
- Cancel
- Download Invoice

## E. Customer Management

Display:
- Customer Name
- Email
- Phone
- Registration Date
- Total Bookings
- Total Spending
- Account Status

## F. Payment Management

Display:
- Transaction ID
- Booking ID
- Customer
- Payment Method
- Amount
- Transaction Date
- Payment Status

Include payment details and refund management UI.

## G. Other Management Pages

Create management interfaces for:
- Destinations
- Hotels
- Hotel Rooms
- Vehicles
- Meals
- Sightseeing Locations
- Reviews
- Offers and Coupons
- Reports
- Settings

Each page should have realistic tables, search, filters, add/edit forms and relevant actions.

# 6. MOCK DATA

Create realistic sample data.

Use Indian destinations such as:
- Manali
- Goa
- Kashmir
- Ooty
- Kerala
- Jaipur
- Darjeeling
- Hyderabad
- Rishikesh

Example package:

Name: Manali Adventure
Duration: 5 Days / 4 Nights
Price: ₹15,000 per person
Maximum Travellers: 20
Includes:
- Hotel accommodation
- Breakfast and dinner
- Transportation
- Sightseeing

Use realistic hotel, transport, itinerary and booking information.

Keep mock data in separate files rather than hardcoding it inside every component.

# 7. FUNCTIONAL REQUIREMENTS

The UI must not be static.

Implement working frontend interactions:

- Navigation between all pages
- Search packages
- Filter packages
- Sort packages
- View package details
- Add/remove wishlist items
- Select travel dates
- Calculate booking price dynamically
- Add/remove travellers
- Multi-step booking navigation
- Form validation
- Create/edit/delete packages
- Add/remove itinerary days
- Add/remove sightseeing locations
- Publish/unpublish packages
- Booking status updates
- Search and filter admin tables
- Modal and drawer interactions
- Toast notifications
- Responsive sidebar
- Loading and empty states

Use local state or mock services to simulate operations.

Do not claim that real authentication, payments or backend persistence exist.

# 8. REUSABLE COMPONENT ARCHITECTURE

Build reusable components such as:

- Button
- Input
- Select
- DatePicker
- SearchBar
- Modal
- Drawer
- DataTable
- Pagination
- StatusBadge
- KpiCard
- PackageCard
- DestinationCard
- Sidebar
- Header
- Breadcrumb
- ImageUploader
- ConfirmationDialog
- Toast
- LoadingSpinner
- EmptyState

Organize components into logical folders.

Suggested structure:

src/
  assets/
  components/
    common/
    customer/
    admin/
    forms/
    layout/
  pages/
    customer/
    admin/
    auth/
  layouts/
  routes/
  services/
  data/
  hooks/
  store/
  utils/
  styles/

Keep components small, reusable and maintainable.

# 9. RESPONSIVE DESIGN

Support:
- Desktop: 1440px
- Laptop: 1280px
- Tablet: 768px
- Mobile: 375px

Ensure:
- Responsive navigation
- Responsive package grids
- Mobile-friendly forms
- Collapsible admin sidebar
- Responsive dashboard cards
- Mobile-friendly booking flow
- Tables that scroll horizontally or transform into cards on smaller screens

# 10. QUALITY REQUIREMENTS

- No broken routes.
- No missing imports.
- No unnecessary code duplication.
- No TypeScript.
- No placeholder pages for requested major screens.
- No buttons without functionality.
- No browser console errors.
- No inconsistent design patterns.
- No horizontal overflow on mobile.
- Use semantic HTML.
- Follow React best practices.
- Keep code readable and maintainable.

# 11. DEVELOPMENT EXECUTION PLAN

Work in the following order:

Phase 1:
Set up project structure, routing, global styles and design system.

Phase 2:
Develop Customer Portal homepage, package listing and package details.

Phase 3:
Develop booking flow and customer dashboard.

Phase 4:
Develop Admin Portal layout and dashboard.

Phase 5:
Develop package management and dynamic package creation form.

Phase 6:
Develop booking, customer and payment management.

Phase 7:
Develop remaining admin management screens.

Phase 8:
Implement responsive layouts and all interactions.

Phase 9:
Run the application, test all routes and interactions, fix errors and verify responsiveness.

IMPORTANT EXECUTION INSTRUCTIONS:

1. Do not stop after creating a plan. Implement the actual application.
2. First inspect the project and then start development.
3. Work phase by phase and verify each phase.
4. Prioritize excellent UI/UX quality.
5. Use realistic images and content.
6. Reuse components and maintain consistent styling.
7. Do not overwrite unrelated existing files.
8. Run the project and fix any errors before declaring completion.
9. Keep the frontend ready for future FastAPI REST API integration.
10. At the end, provide a summary of implemented pages, features, project structure and how to run the application.

The final result should look and feel like a professional, production-quality travel booking and management platform.

i have already created folder struture and based on folders  add the files and implement the application.