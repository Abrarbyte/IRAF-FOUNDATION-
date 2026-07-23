import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import dotenv from 'dotenv';
import paymentRoutes from './routes/payments.js';
import donationRoutes from './routes/donations.js';

dotenv.config();

const app = express();
app.use(cors()); // This allows React to access the data
app.use(express.json());

// Payment Routes
app.use('/api/payments', paymentRoutes);

// Donation Routes (for Admin and DONATE page)
app.use('/api/donations', donationRoutes);

// Auth placeholder (no auth system yet — returns empty list)
app.get('/api/auth/users', (req, res) => {
  res.json({ success: true, users: [] });
});

// XAMPP MySQL Configuration
// Default XAMPP credentials: user='root', password='' (empty)
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',  // Default XAMPP password is empty
  database: process.env.DB_NAME || 'my_project'
});

// Connect to database
db.connect((err) => {
  if (err) {
    console.error('Error connecting to database:', err.message);
    console.log('Make sure XAMPP MySQL is running and the database exists!');
  } else {
    console.log('Connected to XAMPP MySQL database successfully!');
    
    // Create donation table if it doesn't exist
    const createTable = `
      CREATE TABLE IF NOT EXISTS donation (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        address VARCHAR(255),
        mobile VARCHAR(50),
        email VARCHAR(255) NOT NULL,
        country VARCHAR(100),
        donation_amount DECIMAL(15, 2) NOT NULL,
        currency VARCHAR(10) DEFAULT 'INR',
        project VARCHAR(255),
        payment_method VARCHAR(50),
        receipt_number VARCHAR(50) UNIQUE,
        status VARCHAR(50) DEFAULT 'Payment Received',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    db.query(createTable, (err, result) => {
      if (err) {
        console.error('Error creating table:', err.message);
      } else {
        console.log('Donation table ready!');
      }
    });
  }
});

// Create a Route to GET all donations
app.get('/donations', (req, res) => {
  const sql = "SELECT * FROM donation ORDER BY created_at DESC";
  db.query(sql, (err, data) => {
    if (err) return res.status(500).json({ success: false, message: err.message });
    return res.json({ success: true, data: data });
  });
});

// Create a Route to POST (save) a new donation
app.post('/donations', (req, res) => {
  const sql = `
    INSERT INTO donation (name, address, mobile, email, country, donation_amount, currency, project, payment_method, receipt_number, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  
  const values = [
    req.body.name,
    req.body.address || '',
    req.body.mobno || '',
    req.body.email,
    req.body.country || '',
    req.body.donation || 0,
    req.body.currency || 'INR',
    req.body.project || 'General Fund',
    req.body.paymentMethod || 'QR Code',
    req.body.receiptNumber || '',
    req.body.status || 'Payment Received'
  ];
  
  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Error saving donation:', err.message);
      return res.json({ success: false, message: err.message });
    }
    return res.json({ success: true, message: 'Donation saved successfully!', id: result.insertId });
  });
});

// Route to get donation by ID
app.get('/donations/:id', (req, res) => {
  const sql = "SELECT * FROM donation WHERE id = ?";
  db.query(sql, [req.params.id], (err, data) => {
    if (err) return res.json(err);
    return res.json(data[0]);
  });
});

// Route to delete donation
app.delete('/donations/:id', (req, res) => {
  const sql = "DELETE FROM donation WHERE id = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.json(err);
    return res.json({ success: true, message: 'Donation deleted successfully!' });
  });
});

const PORT = process.env.PORT || 5000;

// Route to recreate donation table (for setup)
app.post('/setup/donation-table', (req, res) => {
  const dropTable = "DROP TABLE IF EXISTS donation";
  
  const createTable = `
    CREATE TABLE donation (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      address VARCHAR(255),
      mobile VARCHAR(50),
      email VARCHAR(255) NOT NULL,
      country VARCHAR(100),
      donation_amount DECIMAL(15, 2) NOT NULL,
      currency VARCHAR(10) DEFAULT 'INR',
      project VARCHAR(255),
      payment_method VARCHAR(50),
      receipt_number VARCHAR(50) UNIQUE,
      status VARCHAR(50) DEFAULT 'Payment Received',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  
  db.query(dropTable, (err) => {
    if (err) {
      console.error('Error dropping table:', err.message);
      return res.json({ success: false, message: err.message });
    }
    
    db.query(createTable, (err, result) => {
      if (err) {
        console.error('Error creating table:', err.message);
        return res.json({ success: false, message: err.message });
      }
      console.log('Donation table recreated successfully!');
      return res.json({ success: true, message: 'Donation table created successfully!' });
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
  console.log(`Open http://localhost:${PORT} to access the API`);
});
