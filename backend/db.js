const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

// Fallback configurations if .env not set
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'SSMS',
    port: process.env.DB_PORT || 3306
};

const pool = mysql.createPool(dbConfig);

const promisePool = pool.promise();

// Test connection
promisePool.getConnection()
    .then(connection => {
        console.log('✅ MySQL Database connected successfully!');
        connection.release();
    })
    .catch(err => {
        console.error('❌ Database connection failed:', err.message);
    });

module.exports = promisePool;