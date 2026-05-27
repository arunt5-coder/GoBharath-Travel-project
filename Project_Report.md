# GoTravel / GoBHARATH Project Report

## 1. Project Title
GoTravel: Indian Travel Booking and Resort Dashboard

## 2. Introduction
GoTravel is a web-based travel booking application focused on Indian tourism. It showcases destination cards, search and filter capabilities, booking support, an admin dashboard, and a dynamic state details page powered by JSON data.

## 3. Purpose
The purpose of this project is to build a user-friendly travel portal for college-level demonstration that combines frontend user experience, basic backend routing, and client-side data handling using JSON files.

## 4. Objectives
- Design a responsive travel portal interface.
- Provide destination search, filtering, sorting, favorites, and itinerary capabilities.
- Implement admin functionality for booking and user monitoring.
- Use structured JSON data for states, resorts, reviews, and dynamic state details.
- Build a simple Node.js backend to serve the app and dynamic state pages.

## 5. Technology Stack
- HTML, CSS, JavaScript for frontend
- Node.js with Express for backend routing
- Static JSON data files for content and dataset storage
- LocalStorage for client-side session and state management

## 6. Project Architecture
- `index.html`: Main user dashboard with travel search, filters, wishlist, itinerary, profile, and admin view.
- `admin.html`: Separate admin login and dashboard interface.
- `sript.js`: Client-side script for state display, search, login, filters, favorites, cart, and admin statistics.
- `server.js`: Express server serving static files and dynamic state pages.
- `states.json`, `resorts.json`, `reviews.json`, `statesdata.json`: Dataset files used by the application.

## 7. Key Features
### 7.1 User Dashboard
- Home page with destination cards featuring Indian states.
- Search by state/resort name.
- Region-based filters: North, South, East, West, North-East, All India.
- Sort options: price ascending/descending, rating, name.
- Travel type and amenities filtering.
- Price and rating filters.
- Cart and favorites management.
- User login modal and profile display.
- Itinerary builder and wishlist sections.

### 7.2 Admin Features
- Separate admin login page (`admin.html`).
- Admin dashboard with cards for user count, pending bookings, confirmed bookings, revenue, withdrawn amount, and available balance.
- Approve/reject booking actions and view user activities.
- Tabs for pending approvals, all bookings, and activity logs.
- Withdraw funds interface.

### 7.3 Backend and Dynamic Routing
- `server.js` serves the homepage and static assets.
- Dynamic route `/state/:stateName` loads state details from `statesdata.json`.
- Each state page displays an image, description, top places, and back navigation.

## 8. Dataset Summary
### 8.1 `states.json`
Contains destination cards data for Indian states, including:
- id, region, name, travel window, cuisine, culture, description
- image URL, major spots, price, rating, travel types, bed and room details
- host information, amenities, house rules, cancellation policy, vehicles, food options

### 8.2 `resorts.json`
Contains resort listings for each state with:
- resort name, type, location, rating, price, booking link, amenities

### 8.3 `reviews.json`
Contains user reviews for states showing:
- author, rating, title, comment

### 8.4 `statesdata.json`
Contains dynamic state detail pages used by `/state/:stateName` route with:
- full description, image, and list of top places to visit

## 9. Implementation Details
- Frontend uses localStorage to persist user info, bookings, cart items, favorites, and admin status.
- Authentication is simulated through a login modal and admin credential check.
- The main view is structured as tabbed sections (`Home`, `Wishlist`, `Itinerary`, `Profile`, `Admin`).
- The application is responsive and includes dark mode support.
- The admin dashboard is accessible from `admin.html` and can also be shown in the main app if admin status is active.

## 10. Challenges and Learning Outcomes
- Working with JSON data to render dynamic content in the browser.
- Implementing UI state management using JavaScript and LocalStorage.
- Creating an Express server for static file delivery and dynamic routing.
- Building both user-facing and admin-facing workflows in a single project.
- Designing responsive layouts and interactive filters without a framework.

## 11. Possible Enhancements
- Add real authentication with username/password storage and server-side validation.
- Replace LocalStorage with a real database (MongoDB, MySQL, Firebase).
- Add real booking flow with payment integration.
- Implement user registration and admin role management.
- Add more detailed resort filtering and map-based search.
- Add support for 8 Union Territories and complete the dataset to include all Indian states.

## 12. How to Run
1. Install dependencies: `npm install`
2. Start the server: `node server.js`
3. Open browser at: `http://localhost:3000`

## 13. Files Included
- `index.html`
- `admin.html`
- `sript.js`
- `server.js`
- `states.json`
- `resorts.json`
- `reviews.json`
- `statesdata.json`
- `package.json`

## 14. Conclusion
GoTravel demonstrates a functional travel portal for Indian destinations. It integrates an interactive frontend, simple backend routing, and dataset-driven content, making it suitable for a college project presentation.
