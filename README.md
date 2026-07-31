# CreativeShop E-Commerce Full-Stack Application

A modern, high-performance, and visually stunning e-commerce platform built with ASP.NET Core Web API 9.0 and React.js.

## 🚀 Tech Stack

### Backend
- **Framework:** ASP.NET Core Web API
- **Language:** C#
- **Database:** SQL Server (via Entity Framework Core)
- **Authentication:** JWT (JSON Web Tokens) with BCrypt Hashing
- **Architecture:** Layered Architecture (Controllers, Repositories, DTOs, Data)
- **Mapping:** AutoMapper
- **Documentation:** Swagger (OpenAPI)

### Frontend
- **Framework:** React.js (Vite)
- **Styling:** Tailwind CSS (Amazon & Apple inspired)
- **Animations:** Framer Motion (Page transitions, hover effects, staggered entrance)
- **State Management:** Redux Toolkit
- **Icons:** Lucide React
- **Notifications:** React Hot Toast
- **Charts:** Chart.js (Admin Dashboard)

## 🛠️ Setup Instructions

### Backend (ASP.NET Core)
1. Navigate to the `ECommerceAPI` directory.
2. Ensure you have SQL Server LocalDB installed.
3. Update connection string in `appsettings.json` if necessary.
4. Run migrations:
   ```bash
   dotnet ef database update
   ```
5. Run the application:
   ```bash
   dotnet run
   ```
   *The API will be available at `https://localhost:7196` (verify port in `Properties/launchSettings.json`).*

### Frontend (React)
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run in development mode:
   ```bash
   npm run dev
   ```
   *The application will be available at `http://localhost:5173`.*

## 📈 Database Schema (ER Summary)

### Users Table
- `Id` (PK), `Name`, `Email`, `PasswordHash`, `Role` (User/Admin), `Address`, `CreatedAt`

### Products Table
- `Id` (PK), `Title`, `Description`, `Price`, `Category`, `Stock`, `ImageUrl`, `CreatedAt`

### Orders Table
- `Id` (PK), `UserId` (FK), `TotalPrice`, `Status`, `OrderDate`

### OrderItems Table
- `Id` (PK), `OrderId` (FK), `ProductId` (FK), `Quantity`, `Price`

## 🛡️ Security Features
- **JWT Authentication:** Secure token-based access.
- **Role-Based Access:** Admin-only routes for product management and dashboards.
- **Password Protection:** Industry-standard BCrypt hashing.
- **CSRF Protection:** Configured CORS policies.

## ✨ Key Animations
- **Staggered Grids:** Product cards fade in one by one.
- **Hover Zoom:** Smooth image scaling on product hover.
- **Slide-in Cart:** AnimatePresence handles cart item removal.
- **Sticky Blur:** Backdrop-blur effect on sticky navbar.

## 📝 API Endpoints
- `POST /api/auth/register` - Create user
- `POST /api/auth/login` - Get JWT token
- `GET /api/products` - List all products
- `GET /api/products/{id}` - Product details
- `POST /api/orders` - Place order (Protected)
- `GET /api/orders/dashboard` - Admin stats (Admin Only)
