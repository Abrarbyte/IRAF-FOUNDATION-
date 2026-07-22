import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { jsPDF } from "jspdf";
import "./DONATE.css";

// Load Razorpay script
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    document.body.appendChild(script);
  });
};

// Load PayPal script
const loadPayPalScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://www.paypal.com/sdk/js?client-id=AT180wIxoMMvhxATh-A97RxJ1mFdTFNsAU4Vt2WrnpIeUm8lwInBeT_KCkJ2zxnm70grpIDt8fGDJwwi&currency=USD";
    script.async = true;
    script.onload = () => resolve(true);
    document.body.appendChild(script);
  });
};

const DONATE = () => {
  // Step state: 1 = donor info, 2 = payment, 3 = receipt
  const [step, setStep] = useState(1);
  
  // Donor Information (Step 1)
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [mobno, setMobno] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  
  // Payment Information (Step 2)
  const [donation, setDonation] = useState("");
  const [customAmount, setCustomAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("QR Code");
  const [project, setProject] = useState("");
  
  // Card details
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  
  // UPI details
  const [upiId, setUpiId] = useState("");
  
  // Net Banking details
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  
  // Receipt state
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Payment gateway state
  const [paymentLoading, setPaymentLoading] = useState(false);

  useEffect(() => {
    // Load payment scripts when component mounts
    loadRazorpayScript();
    loadPayPalScript();

    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    const status = params.get('status');

    if (status === 'success' && token) {
      capturePayPalOrder(token);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  // Predefined amounts
  const amounts = [500, 1000, 2000, 5000];

  // Payment modes
  const paymentModes = [
    { id: "QR Code", label: "QR Code", icon: "📱" },
    { id: "Credit Card", label: "Credit Card", icon: "💳" },
    { id: "Debit Card", label: "Debit Card", icon: "💳" },
    { id: "UPI", label: "UPI ID", icon: "📲" },
    { id: "Net Banking", label: "Net Banking", icon: "🏦" },
    { id: "Razorpay", label: "Razorpay", icon: "💳" },
    { id: "PayPal", label: "PayPal", icon: "🌐" }
  ];

  // Country → Currency mapping
  const currencyMap = {
    India: "INR",
    USA: "USD",
    UK: "GBP",
    Canada: "CAD",
    Australia: "AUD",
    "United Arab Emirates": "AED",
    "Saudi Arabia": "SAR",
    Qatar: "QAR",
    Kuwait: "KWD",
    Bahrain: "BHD",
    Oman: "OMR",
    Singapore: "SGD",
    Malaysia: "MYR",
    Pakistan: "PKR",
    Bangladesh: "BDT",
    Nepal: "NPR",
    "Sri Lanka": "LKR",
    Other: "USD"
  };

  // Generate unique receipt number
  const generateReceiptNumber = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `IRAF-${year}${month}${day}-${random}`;
  };

  // Handle amount selection
  const handleAmountSelect = (amount) => {
    setDonation(amount.toString());
    setCustomAmount("");
  };

  // Handle custom amount change
  const handleCustomAmountChange = (value) => {
    setCustomAmount(value);
    setDonation(value);
  };

  // Handle proceed to payment (Step 1 → Step 2)
  const handleProceedToPayment = (e) => {
    e.preventDefault();
    if (name && address && mobno && email && country) {
      setStep(2);
    }
  };

  // Handle donation submission (Step 2 → Step 3)
  const handleDonate = async (e) => {
    e.preventDefault();
    if (!donation || parseFloat(donation) <= 0) {
      alert("Please select or enter a donation amount");
      return;
    }
    if (!project) {
      alert("Please select a project");
      return;
    }
    
    setIsSubmitting(true);
    
    // Create receipt data
    const receipt = {
      receiptNumber: generateReceiptNumber(),
      date: new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      name,
      address,
      mobno,
      email,
      country,
      donation,
      currency: country ? currencyMap[country] : "INR",
      project: project || "General Fund",
      paymentMethod,
      status: "Payment Received"
    };
    
    try {
      // Save donation to MySQL database
      const response = await fetch('http://localhost:5000/donations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          receiptNumber: receipt.receiptNumber,
          name: name,
          address: address,
          mobno: mobno,
          email: email,
          country: country,
          donation: donation,
          currency: receipt.currency,
          project: project,
          paymentMethod: paymentMethod,
          status: receipt.status
        })
      });
      
      const result = await response.json();
      
      if (result.success) {
        console.log('Donation saved to database:', result.data);
      } else {
        console.warn('Failed to save donation to database:', result.message);
        // Continue anyway - don't block the user flow
      }
    } catch (error) {
      console.error('Error saving donation:', error);
      // Continue anyway - don't block the user flow
    }
    
    // Simulate payment processing delay
    setTimeout(() => {
      setReceiptData(receipt);
      setShowReceipt(true);
      setIsSubmitting(false);
      setStep(3);
    }, 1500);
  };

  // Handle Razorpay Payment
  const handleRazorpayPayment = async () => {
    try {
      if (!donation || parseFloat(donation) <= 0) {
        alert("Please enter a donation amount");
        return;
      }
      if (!project) {
        alert("Please select a project");
        return;
      }

      setPaymentLoading(true);

      // Create Razorpay order
      const orderResponse = await fetch('http://localhost:5000/api/payments/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: donation,
          currency: country ? currencyMap[country] : 'INR',
          receipt: generateReceiptNumber(),
          description: `IRAF Donation - ${project}`
        })
      });

      const orderData = await orderResponse.json();

      if (!orderData.success) {
        alert('Failed to create Razorpay order');
        setPaymentLoading(false);
        return;
      }

      // Razorpay options
      const options = {
        key: 'AT180wIxoMMvhxATh-A97RxJ1mFdTFNsAU4Vt2WrnpIeUm8lwInBeT_KCkJ2zxnm70grpIDt8fGDJwwi',
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Intentional Research Action Foundation (IRAF)',
        description: `Donation - ${project}`,
        order_id: orderData.orderId,
        prefill: {
          name: name,
          email: email,
          contact: mobno
        },
        handler: async (response) => {
          // Verify payment
          const verifyResponse = await fetch('http://localhost:3000/api/payments/razorpay/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            })
          });

          const verifyData = await verifyResponse.json();

          if (verifyData.success) {
            const receipt = {
              receiptNumber: generateReceiptNumber(),
              date: new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              }),
              name,
              address,
              mobno,
              email,
              country,
              donation,
              currency: country ? currencyMap[country] : 'INR',
              project: project || 'General Fund',
              paymentMethod: 'Razorpay',
              status: 'Payment Received',
              paymentId: response.razorpay_payment_id
            };

            setReceiptData(receipt);
            setShowReceipt(true);
            setStep(3);
            alert('Payment successful! Thank you for your donation.');
          } else {
            alert('Payment verification failed');
          }
          setPaymentLoading(false);
        },
        theme: { color: '#009975' }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Razorpay error:', error);
      alert('Payment processing error');
      setPaymentLoading(false);
    }
  };

  // Handle PayPal Payment
  const handlePayPalPayment = async () => {
    try {
      if (!donation || parseFloat(donation) <= 0) {
        alert("Please enter a donation amount");
        return;
      }
      if (!project) {
        alert("Please select a project");
        return;
      }

      setPaymentLoading(true);

      // Create PayPal order
      const orderResponse = await fetch('http://localhost:5000/api/payments/paypal/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: donation,
          currency: country ? currencyMap[country] : 'USD',
          description: `IRAF Donation - ${project}`
        })
      });

      const orderData = await orderResponse.json();

      if (!orderData.success) {
        alert('Failed to create PayPal order');
        setPaymentLoading(false);
        return;
      }

      // Redirect to PayPal approval
      const approvalLink = orderData.links.find(link => link.rel === 'approve');
      if (approvalLink) {
        window.location.href = approvalLink.href;
      }
    } catch (error) {
      console.error('PayPal error:', error);
      alert('Payment processing error');
      setPaymentLoading(false);
    }
  };

  const capturePayPalOrder = async (orderId) => {
    try {
      setPaymentLoading(true);
      const captureResponse = await fetch('http://localhost:5000/api/payments/paypal/capture-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId })
      });

      const captureData = await captureResponse.json();
      setPaymentLoading(false);

      if (!captureData.success) {
        alert('PayPal payment capture failed');
        return;
      }

      const receipt = {
        receiptNumber: generateReceiptNumber(),
        date: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        name,
        address,
        mobno,
        email,
        country,
        donation,
        currency: country ? currencyMap[country] : 'USD',
        project: project || 'General Fund',
        paymentMethod: 'PayPal',
        status: 'Payment Received',
        paymentId: captureData.details.id
      };

      setReceiptData(receipt);
      setShowReceipt(true);
      setStep(3);
    } catch (error) {
      console.error('PayPal capture error:', error);
      alert('PayPal payment capture error');
      setPaymentLoading(false);
    }
  };

  // Generate and download PDF receipt
  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFillColor(0, 153, 117);
    doc.rect(0, 0, 210, 50, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.text("Intentional Research Action Foundation (IRAF)", 105, 25, { align: "center" });
    doc.setFontSize(12);
    doc.text("Intentional Research Action Foundation (IRAF)", 105, 35, { align: "center" });
    
    // Receipt title
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(18);
    doc.text("Payment Receipt", 105, 65, { align: "center" });
    
    // Receipt details
    doc.setFontSize(11);
    let y = 85;
    
    // Receipt number and date
    doc.setFont(undefined, 'bold');
    doc.text("Receipt Number:", 20, y);
    doc.setFont(undefined, 'normal');
    doc.text(receiptData.receiptNumber, 80, y);
    
    y += 8;
    doc.setFont(undefined, 'bold');
    doc.text("Date:", 20, y);
    doc.setFont(undefined, 'normal');
    doc.text(receiptData.date, 80, y);
    
    y += 15;
    doc.setDrawColor(200, 200, 200);
    doc.line(20, y, 190, y);
    
    y += 10;
    // Donor Details
    doc.setFont(undefined, 'bold');
    doc.setFontSize(14);
    doc.text("Donor Details", 20, y);
    y += 10;
    
    doc.setFontSize(11);
    doc.setFont(undefined, 'bold');
    doc.text("Name:", 20, y);
    doc.setFont(undefined, 'normal');
    doc.text(receiptData.name, 60, y);
    
    y += 7;
    doc.setFont(undefined, 'bold');
    doc.text("Mobile:", 20, y);
    doc.setFont(undefined, 'normal');
    doc.text(receiptData.mobno, 60, y);
    
    y += 7;
    doc.setFont(undefined, 'bold');
    doc.text("Email:", 20, y);
    doc.setFont(undefined, 'normal');
    doc.text(receiptData.email, 60, y);
    
    y += 7;
    doc.setFont(undefined, 'bold');
    doc.text("Country:", 20, y);
    doc.setFont(undefined, 'normal');
    doc.text(receiptData.country, 60, y);
    
    y += 15;
    doc.line(20, y, 190, y);
    y += 10;
    
    // Donation Details
    doc.setFont(undefined, 'bold');
    doc.setFontSize(14);
    doc.text("Donation Details", 20, y);
    y += 10;
    
    doc.setFontSize(11);
    doc.setFont(undefined, 'bold');
    doc.text("Donation Amount:", 20, y);
    doc.setFont(undefined, 'normal');
    doc.setTextColor(0, 153, 117);
    doc.text(`${receiptData.donation} ${receiptData.currency}`, 80, y);
    
    y += 7;
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'bold');
    doc.text("Project Supported:", 20, y);
    doc.setFont(undefined, 'normal');
    doc.text(receiptData.project, 80, y);
    
    y += 7;
    doc.setFont(undefined, 'bold');
    doc.text("Payment Method:", 20, y);
    doc.setFont(undefined, 'normal');
    doc.text(receiptData.paymentMethod, 80, y);
    
    y += 7;
    doc.setFont(undefined, 'bold');
    doc.text("Status:", 20, y);
    doc.setFont(undefined, 'normal');
    doc.setTextColor(40, 167, 69);
    doc.text(receiptData.status, 80, y);
    
    y += 20;
    doc.setTextColor(0, 0, 0);
    doc.line(20, y, 190, y);
    y += 15;
    
    // Footer
    doc.setFontSize(11);
    doc.setFont(undefined, 'bold');
    doc.text("Thank you for your generous donation!", 105, y, { align: "center" });
    y += 7;
    doc.setFont(undefined, 'normal');
    doc.setFontSize(10);
    doc.text("Your support makes a difference in the lives of those in need.", 105, y, { align: "center" });
    
    y += 20;
    doc.setFontSize(9);
    doc.setTextColor(128, 128, 128);
    doc.text("This is a computer-generated receipt. No signature required.", 105, y, { align: "center" });
    doc.text("Intentional Research Action Foundation (IRAF) - www.iraffoundation.org", 105, y + 5, { align: "center" });
    
    // Save the PDF
    doc.save(`PaymentReceipt_${receiptData.receiptNumber}.pdf`);
  };

  const handleCloseReceipt = () => {
    setShowReceipt(false);
    setStep(1);
    // Reset form
    setName("");
    setAddress("");
    setMobno("");
    setEmail("");
    setCountry("");
    setDonation("");
    setCustomAmount("");
    setPaymentMethod("QR Code");
    setProject("");
    setCardNumber("");
    setExpiryDate("");
    setCvv("");
    setUpiId("");
    setBankName("");
    setAccountNumber("");
  };

  const handleBackToDonorInfo = () => {
    setStep(1);
  };

  return (
    <div className="donate-page">
      {/* Step 3: Receipt Modal */}
      {step === 3 && showReceipt && receiptData ? (
        <div className="receipt-overlay">
          <div className="receipt-modal">
            <div className="receipt-header">
              <h2>Intentional Research Action Foundation (IRAF)</h2>
              <p></p>
              <span className="receipt-subtitle">Payment Receipt</span>
            </div>
            
            <div className="receipt-body">
              <div className="receipt-number">
                <span>Receipt No:</span>
                <strong>{receiptData.receiptNumber}</strong>
              </div>
              <div className="receipt-date">
                <span>Date:</span>
                <strong>{receiptData.date}</strong>
              </div>
              
              <hr />
              
              <div className="receipt-section">
                <h3>Donor Details</h3>
                <p><span>Name:</span> <strong>{receiptData.name}</strong></p>
                <p><span>Mobile:</span> <strong>{receiptData.mobno}</strong></p>
                <p><span>Email:</span> <strong>{receiptData.email}</strong></p>
              </div>
              
              <div className="receipt-section">
                <h3>Donation Details</h3>
                <p><span>Amount:</span> <strong className="amount">{receiptData.donation} {receiptData.currency}</strong></p>
                <p><span>Project:</span> <strong>{receiptData.project}</strong></p>
                <p><span>Payment Method:</span> <strong>{receiptData.paymentMethod}</strong></p>
                <p><span>Status:</span> <strong className="status-paid">{receiptData.status}</strong></p>
              </div>
              
              <hr />
              
              <div className="receipt-footer">
                <p>Thank you for your generous donation!</p>
                <p>Your support makes a difference in the lives of those in need.</p>
              </div>
            </div>
            
            <div className="receipt-actions">
              <button className="download-btn" onClick={handleDownloadPDF}>
                Download Receipt (PDF)
              </button>
              <button className="close-btn" onClick={handleCloseReceipt}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Step Indicator */}
          <div className="step-indicator">
            <div className={`step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
              <div className="step-number">{step > 1 ? '✓' : '1'}</div>
              <div className="step-label">Donor Info</div>
            </div>
            <div className={`step-line ${step > 1 ? 'filled' : ''}`}></div>
            <div className={`step ${step >= 2 ? 'active' : ''}`}>
              <div className="step-number">2</div>
              <div className="step-label">Payment</div>
            </div>
          </div>

          {/* Step 1: Donor Information Form */}
          {step === 1 && (
            <form className="donate-form" onSubmit={handleProceedToPayment}>
              <h1>Share your details to begin your giving journey</h1>

              {/* Full Name */}
              <label>
                Full Name
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>

              {/* Home Address */}
              <label>
                Home Address
                <input
                  type="text"
                  name="address"
                  placeholder="Enter your address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </label>

              {/* Mobile No. */}
              <label>
                Mobile No.
                <input
                  type="text"
                  name="mobno"
                  placeholder="Enter your mobile number"
                  value={mobno}
                  onChange={(e) => setMobno(e.target.value)}
                  required
                />
              </label>

              {/* Email */}
              <label>
                E-Mail Address
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>

              {/* Country */}
              <label>
                Country
                <select
                  name="country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  required
                >
                  <option value="">Select Country</option>
                  <option value="India">India</option>
                  <option value="USA">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                  <option value="United Arab Emirates">United Arab Emirates</option>
                  <option value="Saudi Arabia">Saudi Arabia</option>
                  <option value="Qatar">Qatar</option>
                  <option value="Kuwait">Kuwait</option>
                  <option value="Singapore">Singapore</option>
                  <option value="Malaysia">Malaysia</option>
                  <option value="Pakistan">Pakistan</option>
                  <option value="Bangladesh">Bangladesh</option>
                  <option value="Other">Other</option>
                </select>
              </label>

              <button type="submit" className="proceed-btn">
                Proceed to Payment
              </button>
            </form>
          )}

          {/* Step 2: Payment Form */}
          {step === 2 && (
            <div className="payment-page">
              <div className="payment-header">
                <h2>Intentional Research Action Foundation (IRAF)</h2>
              </div>

              {/* Donor Details Summary */}
              <div className="donor-summary">
                <h3>Donor Details</h3>
                <div className="donor-info-grid">
                  <div className="donor-field">
                    <span className="field-label">Name</span>
                    <span className="field-value">{name}</span>
                  </div>
                  <div className="donor-field">
                    <span className="field-label">Mobile</span>
                    <span className="field-value">{mobno}</span>
                  </div>
                  <div className="donor-field">
                    <span className="field-label">Email</span>
                    <span className="field-value">{email}</span>
                  </div>
                </div>
              </div>

              {/* Payment Details */}
              <form className="payment-form" onSubmit={handleDonate}>
                <div className="payment-section">
                  <h3>Payment Details</h3>
                  
                  {/* Select Amount */}
                  <label className="payment-label">Select Amount</label>
                  <div className="amount-buttons">
                    {amounts.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        className={`amount-btn ${donation === amount.toString() ? 'selected' : ''}`}
                        onClick={() => handleAmountSelect(amount)}
                      >
                        {amount}
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    className="custom-amount-input"
                    placeholder="Other Amount"
                    value={customAmount}
                    onChange={(e) => handleCustomAmountChange(e.target.value)}
                    min="1"
                  />

                  {/* Select Payment Mode */}
                  <label className="payment-label">Select Payment Mode</label>
                  <div className="payment-mode-selector">
                    {paymentModes.map((mode) => (
                      <div
                        key={mode.id}
                        className={`payment-mode-option ${paymentMethod === mode.id ? 'selected' : ''}`}
                        onClick={() => setPaymentMethod(mode.id)}
                      >
                        <span className="mode-icon">{mode.icon}</span>
                        <span>{mode.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* QR Code Display */}
                  {paymentMethod === "QR Code" && (
                    <div className="qr-code-display">
                      <img src="/images/payment01.png" alt="QR Code" />
                      <p>Scan to Pay</p>
                    </div>
                  )}

                  {/* Credit Card Details */}
                  {paymentMethod === "Credit Card" && (
                    <div className="card-details">
                      <input
                        type="text"
                        placeholder="Card Number"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        maxLength="16"
                      />
                      <div className="card-expiry-cvv">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          value={expiryDate}
                          onChange={(e) => setExpiryDate(e.target.value)}
                          maxLength="5"
                        />
                        <input
                          type="password"
                          placeholder="CVV"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value)}
                          maxLength="4"
                        />
                      </div>
                    </div>
                  )}

                  {/* Debit Card Details */}
                  {paymentMethod === "Debit Card" && (
                    <div className="card-details">
                      <input
                        type="text"
                        placeholder="Card Number"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        maxLength="16"
                      />
                      <div className="card-expiry-cvv">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          value={expiryDate}
                          onChange={(e) => setExpiryDate(e.target.value)}
                          maxLength="5"
                        />
                        <input
                          type="password"
                          placeholder="PIN"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value)}
                          maxLength="4"
                        />
                      </div>
                    </div>
                  )}

                  {/* UPI Details */}
                  {paymentMethod === "UPI" && (
                    <div className="upi-details">
                      <input
                        type="text"
                        placeholder="Enter UPI ID (e.g., name@upi)"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                      />
                      <p className="upi-hint">You can pay using any UPI app (Google Pay, PhonePe, Paytm, etc.)</p>
                    </div>
                  )}

                  {/* Net Banking Details */}
                  {paymentMethod === "Net Banking" && (
                    <div className="netbanking-details">
                      <input
                        type="text"
                        placeholder="Bank Name"
                        value={bankName}
                        onChange={(e) => setBankName(e.target.value)}
                      />
                      <input
                        type="text"
                        placeholder="Account Number"
                        value={accountNumber}
                        onChange={(e) => setAccountNumber(e.target.value)}
                      />
                    </div>
                  )}

                  {/* Select Project */}
                  <label className="payment-label">Select Project</label>
                  <select
                    name="project"
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                    className="project-select"
                    required
                  >
                    <option value="">Select Project</option>
                    <option value="Medical Aid and Relief">Medical Aid and Relief</option>
                    <option value="Vaccination and Prevention">Vaccination and Prevention</option>
                    <option value="Maternal and Child Health">Maternal and Child Health</option>
                    <option value="Mental Health Support">Mental Health Support</option>
                    <option value="General Fund">General Fund</option>
                    <option value="Emergency Relief">Emergency Relief</option>
                    <option value="Education Support">Education Support</option>
                    <option value="Clean Water Access">Clean Water Access</option>
                  </select>
                </div>

                <div className="button-group">
                  <button type="button" className="back-btn" onClick={handleBackToDonorInfo}>
                    Back
                  </button>
                  {paymentMethod === 'Razorpay' ? (
                    <button
                      type="button"
                      className="donate-submit-btn"
                      onClick={handleRazorpayPayment}
                      disabled={paymentLoading}
                    >
                      {paymentLoading ? 'Processing...' : 'Pay with Razorpay'}
                    </button>
                  ) : paymentMethod === 'PayPal' ? (
                    <button
                      type="button"
                      className="donate-submit-btn"
                      onClick={handlePayPalPayment}
                      disabled={paymentLoading}
                    >
                      {paymentLoading ? 'Processing...' : 'Pay with PayPal'}
                    </button>
                  ) : (
                    <button type="submit" className="donate-submit-btn" disabled={isSubmitting}>
                      {isSubmitting ? 'Processing...' : 'DONATE❤️'}
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default DONATE;
