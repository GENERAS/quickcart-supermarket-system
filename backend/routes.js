const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('./db');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'quickcart_super_secret_key_2025';

// ============ MIDDLEWARE ============
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ error: 'Access denied. No token provided.' });
    }
    
    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token.' });
        }
        req.user = user;
        next();
    });
};

// ============ AUTHENTICATION ============
// Register
router.post('/api/register', async (req, res) => {
    try {
        const { username, password, email, full_name, role } = req.body;
        
        // Check if user exists
        const [existing] = await db.query('SELECT id FROM users WHERE username = ?', [username]);
        if (existing.length > 0) {
            return res.status(400).json({ error: 'Username already exists' });
        }
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Insert user
        const [result] = await db.query(
            'INSERT INTO users (username, password, email, full_name, role) VALUES (?, ?, ?, ?, ?)',
            [username, hashedPassword, email, full_name, role || 'cashier']
        );
        
        res.status(201).json({ message: 'User registered successfully', userId: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Registration failed' });
    }
});

// Login
router.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        const [users] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        
        if (users.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        const user = users[0];
        const validPassword = await bcrypt.compare(password, user.password);
        
        if (!validPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role },
            JWT_SECRET,
            { expiresIn: '24h' }
        );
        
        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                username: user.username,
                full_name: user.full_name,
                role: user.role
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// ============ PRODUCTS (Full CRUD) ============
// Get all products
router.get('/api/products', authenticateToken, async (req, res) => {
    try {
        const [products] = await db.query('SELECT * FROM Product ORDER BY productId');
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get single product
router.get('/api/products/:id', authenticateToken, async (req, res) => {
    try {
        const [product] = await db.query('SELECT * FROM Product WHERE productId = ?', [req.params.id]);
        if (product.length === 0) return res.status(404).json({ error: 'Product not found' });
        res.json(product[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create product (INSERT)
router.post('/api/products', authenticateToken, async (req, res) => {
    try {
        const { productId, name, price, quantity } = req.body;
        
        // Check if product exists
        const [existing] = await db.query('SELECT productId FROM Product WHERE productId = ?', [productId]);
        if (existing.length > 0) {
            return res.status(400).json({ error: 'Product ID already exists' });
        }
        
        const [result] = await db.query(
            'INSERT INTO Product (productId, name, price, quantity) VALUES (?, ?, ?, ?)',
            [productId, name, price, quantity]
        );
        
        res.status(201).json({ message: 'Product created successfully', productId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update product (UPDATE)
router.put('/api/products/:id', authenticateToken, async (req, res) => {
    try {
        const { name, price, quantity } = req.body;
        const [result] = await db.query(
            'UPDATE Product SET name = ?, price = ?, quantity = ? WHERE productId = ?',
            [name, price, quantity, req.params.id]
        );
        
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Product not found' });
        res.json({ message: 'Product updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete product (DELETE)
router.delete('/api/products/:id', authenticateToken, async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM Product WHERE productId = ?', [req.params.id]);
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Product not found' });
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ============ CUSTOMERS (Insert only) ============
router.get('/api/customers', authenticateToken, async (req, res) => {
    try {
        const [customers] = await db.query('SELECT * FROM Customer ORDER BY customerId DESC');
        res.json(customers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/api/customers', authenticateToken, async (req, res) => {
    try {
        const { names, phone, email } = req.body;
        const [result] = await db.query(
            'INSERT INTO Customer (names, phone, email) VALUES (?, ?, ?)',
            [names, phone, email]
        );
        res.status(201).json({ message: 'Customer added successfully', customerId: result.insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ============ SALES (Insert only) ============
router.get('/api/sales', authenticateToken, async (req, res) => {
    try {
        const [sales] = await db.query(`
            SELECT s.*, c.names as customer_name 
            FROM Sale s
            JOIN Customer c ON s.customerId = c.customerId
            ORDER BY s.saleDate DESC, s.saleTime DESC
        `);
        res.json(sales);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/api/sales', authenticateToken, async (req, res) => {
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();
        
        const { customerId, items, totalAmount } = req.body;
        const saleDate = new Date().toISOString().split('T')[0];
        const saleTime = new Date().toTimeString().split(' ')[0];
        
        // Insert sale
        const [saleResult] = await connection.query(
            'INSERT INTO Sale (customerId, totalAmount, saleDate, saleTime, created_by) VALUES (?, ?, ?, ?, ?)',
            [customerId, totalAmount, saleDate, saleTime, req.user.id]
        );
        
        const saleId = saleResult.insertId;
        
        // Insert sale items and update stock
        for (const item of items) {
            await connection.query(
                'INSERT INTO SaleItem (saleId, productId, quantity, subtotal) VALUES (?, ?, ?, ?)',
                [saleId, item.productId, item.quantity, item.subtotal]
            );
            
            // Update product quantity (decrease stock)
            await connection.query(
                'UPDATE Product SET quantity = quantity - ? WHERE productId = ? AND quantity >= ?',
                [item.quantity, item.productId, item.quantity]
            );
        }
        
        await connection.commit();
        res.status(201).json({ message: 'Sale recorded successfully', saleId });
    } catch (error) {
        await connection.rollback();
        console.error(error);
        res.status(500).json({ error: 'Sale failed: ' + error.message });
    } finally {
        connection.release();
    }
});

// ============ REPORTS ============
router.get('/api/reports/daily', authenticateToken, async (req, res) => {
    try {
        const { date } = req.query;
        const reportDate = date || new Date().toISOString().split('T')[0];
        
        const [report] = await db.query(`
            SELECT 
                c.names as customer_name,
                p.name as product_name,
                si.quantity as quantity_sold,
                si.subtotal,
                s.saleDate,
                s.totalAmount
            FROM SaleItem si
            JOIN Sale s ON si.saleId = s.saleId
            JOIN Customer c ON s.customerId = c.customerId
            JOIN Product p ON si.productId = p.productId
            WHERE s.saleDate = ?
            ORDER BY s.saleTime DESC
        `, [reportDate]);
        
        res.json(report);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/api/reports/summary', authenticateToken, async (req, res) => {
    try {
        const [summary] = await db.query(`
            SELECT 
                COUNT(DISTINCT s.saleId) as total_sales,
                SUM(s.totalAmount) as total_revenue,
                COUNT(DISTINCT s.customerId) as unique_customers,
                SUM(si.quantity) as total_items_sold
            FROM Sale s
            JOIN SaleItem si ON s.saleId = si.saleId
            WHERE s.saleDate = CURDATE()
        `);
        
        const [lowStock] = await db.query(`
            SELECT COUNT(*) as low_stock_count 
            FROM Product 
            WHERE quantity < 10
        `);
        
        res.json({ ...summary[0], ...lowStock[0] });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;