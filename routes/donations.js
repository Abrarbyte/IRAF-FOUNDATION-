import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

// Create donations table if it doesn't exist
const createTableQuery = `
  CREATE TABLE IF NOT EXISTS donations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    receipt_number VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    mobile VARCHAR(50),
    email VARCHAR(255) NOT NULL,
    country VARCHAR(100),
    donation_amount DECIMAL(15, 2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'INR',
    project VARCHAR(255),
    payment_method VARCHAR(50),
    status VARCHAR(50) DEFAULT 'Payment Received',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`;

// Initialize table on server start
pool.execute(createTableQuery)
  .then(() => console.log('Donations table ready'))
  .catch(err => console.error('Error creating donations table:', err));

// POST - Save a new donation
router.post('/', async (req, res) => {
  try {
    const {
      receiptNumber,
      name,
      address,
      mobno,
      email,
      country,
      donation,
      currency,
      project,
      paymentMethod,
      status
    } = req.body;

    // Validate required fields
    if (!name || !email || !donation) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name, email, and donation amount are required' 
      });
    }

    const query = `
      INSERT INTO donations 
      (receipt_number, name, address, mobile, email, country, donation_amount, currency, project, payment_method, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      receiptNumber || `IRAF-${Date.now()}`,
      name,
      address || '',
      mobno || '',
      email,
      country || '',
      parseFloat(donation) || 0,
      currency || 'INR',
      project || 'General Fund',
      paymentMethod || 'QR Code',
      status || 'Payment Received'
    ];

    const [result] = await pool.execute(query, values);

    res.status(201).json({
      success: true,
      message: 'Donation saved successfully',
      data: {
        id: result.insertId,
        receiptNumber: receiptNumber
      }
    });

  } catch (error) {
    console.error('Error saving donation:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to save donation',
      error: error.message
    });
  }
});

// GET - Get all donations (for admin)
router.get('/', async (req, res) => {
  try {
    const [donations] = await pool.execute('SELECT * FROM donations ORDER BY created_at DESC');
    res.json({
      success: true,
      data: donations
    });
  } catch (error) {
    console.error('Error fetching donations:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch donations'
    });
  }
});

// GET - Get donation by receipt number
router.get('/:receiptNumber', async (req, res) => {
  try {
    const { receiptNumber } = req.params;
    const [donation] = await pool.execute(
      'SELECT * FROM donations WHERE receipt_number = ?',
      [receiptNumber]
    );

    if (donation.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found'
      });
    }

    res.json({
      success: true,
      data: donation[0]
    });
  } catch (error) {
    console.error('Error fetching donation:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch donation'
    });
  }
});

export default router;
