# Product List & Management (Admin Only)

Simple full-stack product CRUD app for the machine test.

## Project Structure

```text
root/
  Backend/
  Frontend/
  README.md
```

## Prerequisites

- Node.js 18+ recommended
- npm
- MongoDB running locally or a MongoDB Atlas connection string

## Environment Setup

### Backend

Example:

```env
PORT=5000
MONGO_URI=mongodb://your_mongo_db_url/product_management
JWT_SECRET=replace_with_a_strong_secret
JWT_EXPIRES_IN=1d
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Admin@123
FRONTEND_URL=http://localhost:5173
```

### Frontend

Example:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## Install Dependencies

From the repository root:

```bash
cd Backend
npm install

cd ../Frontend
npm install
```

## Run Locally

### 1. Start the backend



```bash
cd Backend
npm run dev
```

The backend runs on `http://localhost:5000` and exposes the API under `http://localhost:5000/api`.

### 2. Start the frontend

In a second terminal:

```bash
cd Frontend
npm run dev
```

The frontend runs on `http://localhost:5173`.

## Default Admin Credentials

The backend creates a default admin user on start if it does not already exist.

- Email: `admin@example.com`
- Password: `Admin@123`

You can also run the seed separately:

```bash
cd Backend
npm run seed
```

## API Overview

Base URL: `http://localhost:5000/api`

Note: After successful login the server sets a secure `httpOnly` cookie named `token`. The frontend sends this cookie with subsequent requests (via credentials).

### Auth

- `POST /auth/login`

### Public Products

- `GET /products`
- `GET /products/:id`

### Protected Products

- `POST /products`
- `PUT /products/:id`
- `DELETE /products/:id`

Protected routes require `Authorization: Bearer <token>`.

## Sample API Usage

### Login

```bash
curl.exe -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@example.com\",\"password\":\"Admin@123\"}"
```

### Get all products

```bash
curl http://localhost:5000/api/products
```

### Get one product

```bash
curl http://localhost:5000/api/products/<PRODUCT_ID>
```

### Create a product with an optional image

```bash
curl.exe -X POST http://localhost:5000/api/products -H "Authorization: Bearer <TOKEN>" -F "name=Sample Product" -F "price=99.99" -F "category=Electronics" -F "inStock=true" -F "image=@C:\path\to\image.jpg"
```

### Update a product

```bash
curl.exe -X PUT http://localhost:5000/api/products/<PRODUCT_ID> -H "Authorization: Bearer <TOKEN>" -F "name=Updated Product" -F "price=149.99" -F "category=Home" -F "inStock=false"
```

### Delete a product

```bash
curl.exe -X DELETE http://localhost:5000/api/products/<PRODUCT_ID> -H "Authorization: Bearer <TOKEN>"
```

## Notes

- Uploaded images are stored locally inside `Backend/src/uploads`.
- The backend serves them at `/uploads/<filename>`.
- The frontend automatically attaches the JWT token on API requests after login.
