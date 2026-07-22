import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

// XAMPP MySQL Configuration
// Default XAMPP credentials: user='root', password='' (empty)
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',  // Default XAMPP password is empty
  database: process.env.DB_NAME || 'my_project',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test the connection
export const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ XAMPP MySQL Database connected successfully!');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.log('Make sure XAMPP MySQL is running and the database exists!');
    return false;
  }
};

export default pool;
