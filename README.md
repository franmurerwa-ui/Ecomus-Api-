# Assignment header :Ecomus 
 An E-Commerce Platform
 built with React, Vite, and Tailwind CSS. Ecomus provides a seamless shopping experience with authentication, product browsing, cart management, and order tracking.

## Ecomus Features

### Shopping
- **Product Catalog** - Browse thousands of products with filtering and search
- **Category Management** - Organize products by categories
- **Product Details** - Comprehensive product pages with images, descriptions, and variants
- **Cart Management** - Add/remove items, adjust quantities with persistent storage
- **Wishlist** - Save favorite products for later

### Authentication & Authorisation
- **User Registration** - Create new accounts with email validation
- **Login/Logout** - Secure authentication with JWT tokens
- **User Profile** - View and manage user information
- **Order History** - Track all past orders and their status

### Checkout & Orders
- **Secure Checkout** - Multi-step checkout process
- **Order Confirmation** - Instant order confirmation with order ID
- **Order Tracking** - View order details, items, and status
- **Order Success Page** - Confirmation page after successful purchase

### 📱 Responsive Design
- **Mobile-First Approach** - Optimized for all screen sizes (mobile, tablet, desktop)
- **Touch-Friendly UI** - Easy navigation on mobile devices
- **Responsive Navigation** - Hamburger menu on mobile, desktop nav on larger screens
- **Adaptive Layouts** - Components adjust gracefully across breakpoints

The application is opened at `http://localhost:5174/`

## Project Structure

```
src/
├── api/              # API services (axios, product, auth, cart, order services)
├── components/       # Reusable components
│   ├── cart/        # Shopping cart components
│   ├── layout/      # Header, Footer, Layout
│   ├── product/     # Product cards and displays
│   └── ui/          # UI components (Button, Badge, Toast, etc)
├── pages/           # Page components (Home, Products, Checkout, Orders, etc)
├── router/          # Route configuration and protected routes
├── store/           # Zustand state management (auth, cart, wishlist, toast)
├── utils/           # Helper functions (formatters, etc)
└── App.jsx          # Main app component

```

### UI Components
- **Button** - Multiple variants (primary, secondary, ghost, danger) and sizes
- **Badge** - Status indicators and labels
- **Toast** - Notification system for user feedback
- **SkeletonCard** - Loading placeholder for product cards
- **EmptyState** - Empty state illustrations

### Pages
- **HomePage** - Hero section, featured products, category showcase
- **ProductsPage** - Product listing with filters and search
- **ProductDetailPage** - Detailed product view with variants
- **CartPage** - Shopping cart with item management
- **CheckoutPage** - Order confirmation and payment
- **OrdersPage** - Order history and tracking
- **OrderDetailPage** - Detailed order information
- **WishlistPage** - Saved favorite products
- **AuthPages** - Login and registration

### State Management
- **authStore** - User authentication and profile
- **cartStore** - Shopping cart management
- **wishlistStore** - Wishlist items
- **toastStore** - Notification system

## Protected Routes

Certain routes require authentication:
- `/orders` - View order history
- `/checkout` - Complete purchase
- `/wishlist` - Access wishlist

Unauthenticated users are redirected to the login page.

## API Integration

**Base URL:** [https://e-commas-apis-production-e0f8.up.railway.app]

**Swagger Documentation:** [https://e-commas-apis-production-e0f8.up.railway.app/api-docs/]

### Authentication Endpoints
```
POST   /api/auth/users/register    - Register new user
POST   /api/auth/users/login       - Login user
GET    /api/auth/users/me          - Get current user profile
```

### Product Endpoints (Public)
```
GET    /api/public/products                      - Get all products
GET    /api/public/products/:id                  - Get product by ID
GET    /api/public/products/category/:categoryId - Get products by category (with pagination)
```

Query Parameters for category products:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 12)

### Category Endpoints
```
GET    /api/categories     - Get all categories
```

Query Parameters:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 50)

### Cart Endpoints (Protected)
```
GET    /api/auth/cart                  - Get current cart
POST   /api/auth/cart/items            - Add item to cart
PATCH  /api/auth/cart/items/:itemId    - Update cart item quantity
DELETE /api/auth/cart/items/:itemId    - Remove item from cart
DELETE /api/auth/cart                  - Clear entire cart
```

Cart Item Payload:
```json
{
  "productId": "string",
  "variantId": "string (required by API)",
  "quantity": "number"
}
```

### Order Endpoints (Protected)
```
POST   /api/auth/orders          - Create order from cart
POST   /api/auth/orders/buy      - Direct purchase (buy now)
GET    /api/auth/orders          - Get user's orders
GET    /api/auth/orders/:id      - Get specific order details
```

Query Parameters for GET orders:
- `status` - Filter by order status (optional)

Order Payload for buy now:
```json
{
  "productId": "string",
  "variantId": "string (optional)",
  "quantity": "number"
}
```

### Authentication
All protected endpoints (prefixed with `/api/auth/`) require:
- **Authorization Header**: `Bearer {token}`
- Token obtained from login response
- Stored in `localStorage` by the auth store

### Response Format
All endpoints return responses in the format:
```json
{
  "success": true/false,
  "data": { ... },
  "message": "string (optional)"
}
```
1. Visit the **Swagger Documentation**: [https://e-commas-apis-production-e0f8.up.railway.app/api-docs/](https://e-commas-apis-production-e0f8.up.railway.app/api-docs/)
2. Test endpoints directly in Swagger UI before integrating
3. Obtain authentication tokens through the `/api/auth/users/login` endpoint
4. Include tokens in all protected endpoint calls

API endpoints are configured in `src/api/axiosInstance.js` with interceptors for error handling and token management.


## Design System

This project uses a custom design system with:
- **Colors**: Primary (purple), Accent (pink), Success, Warning, Error
- **Typography**: Inter (body), Outfit (display)
- **Spacing**: 8px base unit system
- **Border Radius**: Consistent rounding system
- **Shadows**: Layered shadow system for depth

## Dependencies

  are found in `package.json`

Author: Francoise MURERWA 
Assignment: ECOMUS Api

