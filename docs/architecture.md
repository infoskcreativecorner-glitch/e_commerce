# System Architecture and Design

## 1. System Architecture Diagram (Text Representation)

```text
[ Frontend: React + Vite ] 
      |
      | HTTP (REST API)
      v
[ Backend: ASP.NET Core Web API ] <--- [ JWT Authentication ]
      |
      | Entity Framework Core
      v
[ Database: SQL Server ]
```

## 2. Entity Relationship (ER) Diagram

```text
  +----------------+       +----------------+       +----------------+
  |      User      |       |     Order      |       |   OrderItem    |
  +----------------+       +----------------+       +----------------+
  | Id (PK)        | 1   * | Id (PK)        | 1   * | Id (PK)        |
  | Name           +-------< UserId (FK)    |-------< OrderId (FK)   |
  | Email          |       | TotalPrice     |       | ProductId (FK) >----+
  | PasswordHash   |       | Status         |       | Quantity       |    |
  | Role           |       | OrderDate      |       | Price          |    |
  | Address        |       +----------------+       +----------------+    |
  | CreatedAt      |                                                      |
  +----------------+                                                      |
                                                                          |
                                                                          |
                                                    +----------------+    |
                                                    |    Product     |    |
                                                    +----------------+    |
                                                    | Id (PK)        | *  |
                                                    | Title          +----+
                                                    | Description    |
                                                    | Price          |
                                                    | Category       |
                                                    | Stock          |
                                                    | ImageUrl       |
                                                    +----------------+
```

## 3. Technology Stack Rationale

- **ASP.NET Core:** Provides a robust, highly-performant, and scalable backend framework with first-class support for dependency injection and asynchronous programming.
- **SQL Server:** Enterprise-grade relational database ensured data integrity and security.
- **React.js:** Offers a component-based architecture for building a dynamic and responsive user interface.
- **Redux Toolkit:** Simplifies complex state management across the application (Auth, Cart, Products).
- **Tailwind CSS v4:** Enables rapid UI development with a utility-first approach and high-performance compilation.
- **Framer Motion:** Adds professional-grade animations that enhance user engagement and premium feel.
