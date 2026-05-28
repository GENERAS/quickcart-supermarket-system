"# QuickCart Supermarket Management System" 
# 🛒 QuickCart Supermarket Management System

A full-stack web application for managing supermarket operations including products, sales, customers, and real-time stock tracking.

## 🎯 Problem Solved
- Eliminates paper-based manual sales recording
- Prevents stock mismanagement with real-time tracking
- Provides instant daily sales reports with charts
- Tracks customer purchase history
- Automatic stock deduction on sales

## ✨ Features

### 🔐 Authentication
- User registration and login
- Session-based JWT authentication
- Role-based access (Admin/Cashier)

### 📦 Product Management
- Add, edit, delete products
- Real-time stock tracking
- Low stock alerts (<10 items)
- Search products by name/ID

### 🛍️ Point of Sale (POS)
- 3-click sales process
- Shopping cart system
- Customer selection
- Automatic stock deduction
- Digital receipts

### 👥 Customer Management
- Add new customers
- Customer database with contact info
- Purchase history tracking

### 📊 Reports & Analytics
- Daily sales report
- Sales summary dashboard
- Product sales distribution chart
- CSV export functionality
- Real-time revenue tracking

## 🛠️ Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Lucide React Icons
- Recharts (for analytics)
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MySQL
- JWT for authentication
- Bcrypt for password hashing

## 📋 Prerequisites

- Node.js (v16 or higher)
- MySQL (v8 or higher)
- npm or yarn

## 🚀 Installation

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/YOUR_USERNAME/quickcart-supermarket-system.git
cd quickcart-supermarket-system
\`\`\`

### 2. Database Setup
\`\`\`sql
-- Create database
CREATE DATABASE SSMS;
USE SSMS;

-- Run all queries from database.sql file
\`\`\`

### 3. Backend Setup
\`\`\`bash
cd backend-project
npm install
npm start
# Runs on http://localhost:5000
\`\`\`

### 4. Frontend Setup
\`\`\`bash
cd frontend-project
npm install
npm run dev
# Runs on http://localhost:5173
\`\`\`

### 5. Default Login
- **Username:** admin
- **Password:** admin123

## 📸 Screenshots

*(Add screenshots of your app here)*

## 📁 Project Structure

\`\`\`
SUPERMARKET-SALES-SYSTEM/
├── backend-project/
│   ├── db.js
│   ├── server.js
│   ├── routes.js
│   └── package.json
├── frontend-project/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
\`\`\`

## 🎯 Key Features Demo

### Point of Sale
1. Select customer or add new
2. Add products to cart
3. Complete sale → Auto stock deduction

### Stock Management
- Real-time quantity updates
- Low stock warnings
- Edit/delete products

### Reporting
- Daily sales breakdown
- Visual charts
- CSV export for accounting

## 🤝 Contributing

This is a practical exam project. For educational purposes only.

## 📝 License

MIT License

## 👨‍💻 Author

-generaskagiraneza
- Exam: National Practical Exam 2025
- Project: Supermarket Sales Management System (SSMS)

## 🎉 Acknowledgments

- NESA Rwanda for exam structure
- React, Node.js, and MySQL communities