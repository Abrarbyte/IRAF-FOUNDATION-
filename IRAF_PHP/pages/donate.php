<?php
$pageTitle = 'Donate — IRAF Foundation';
$pageMeta  = 'Donate to IRAF Foundation. Your contribution supports education, health, environment, and emergency relief.';
$extraCSS  = '<link rel="stylesheet" href="' . APP_URL . '/assets/css/donate.css" />';
$extraJS   = '<script src="' . APP_URL . '/assets/js/donate.js"></script>';
?>

<!-- Page Banner -->
<div class="page-banner">
  <div class="container-xl page-banner-content">
    <nav aria-label="breadcrumb" class="breadcrumb-iraf">
      <ol class="breadcrumb mb-3">
        <li class="breadcrumb-item"><a href="<?= APP_URL ?>/">Home</a></li>
        <li class="breadcrumb-item active">Donate</li>
      </ol>
    </nav>
    <h1 class="section-title text-white">Make a <span>Donation</span></h1>
    <p class="text-white-50">Your generosity changes lives around the world.</p>
  </div>
</div>

<section class="section-pad" style="background: var(--iraf-bg);">
  <div class="container-xl">
    <div class="row g-5 justify-content-center">

      <!-- ── Step Indicator ─────────────────────────────────────── -->
      <div class="col-12">
        <div class="donate-steps">
          <div class="d-step active" id="dstep1"><div class="d-step-num">1</div><div class="d-step-label">Donor Info</div></div>
          <div class="d-step-line" id="dline1"></div>
          <div class="d-step" id="dstep2"><div class="d-step-num">2</div><div class="d-step-label">Payment</div></div>
          <div class="d-step-line" id="dline2"></div>
          <div class="d-step" id="dstep3"><div class="d-step-num">✓</div><div class="d-step-label">Receipt</div></div>
        </div>
      </div>

      <!-- ── STEP 1: Donor Information ──────────────────────────── -->
      <div class="col-lg-8" id="step1Panel">
        <div class="iraf-card">
          <h3 class="fw-800 mb-1">Your Details</h3>
          <p class="text-muted small mb-4">Please fill in your information to proceed.</p>

          <div id="donorAlert" class="iraf-alert mb-3"></div>

          <form id="donorForm" class="iraf-form" novalidate>
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label">Full Name <span class="text-danger">*</span></label>
                <input type="text" class="form-control" id="dName" placeholder="Your full name" required />
              </div>
              <div class="col-md-6">
                <label class="form-label">Mobile No. <span class="text-danger">*</span></label>
                <input type="tel" class="form-control" id="dMobile" placeholder="+91 XXXXX XXXXX" required />
              </div>
              <div class="col-12">
                <label class="form-label">Home Address <span class="text-danger">*</span></label>
                <input type="text" class="form-control" id="dAddress" placeholder="Street, City" required />
              </div>
              <div class="col-md-6">
                <label class="form-label">Email Address <span class="text-danger">*</span></label>
                <input type="email" class="form-control" id="dEmail" placeholder="you@example.com" required />
              </div>
              <div class="col-md-6">
                <label class="form-label">Country <span class="text-danger">*</span></label>
                <select class="form-select" id="dCountry" required>
                  <option value="">Select Country</option>
                  <option value="India" selected>India</option>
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
              </div>
            </div>
            <button type="submit" class="btn-iraf btn w-100 mt-4" id="proceedBtn">
              Proceed to Payment <i class="fas fa-arrow-right ms-2"></i>
            </button>
          </form>
        </div>
      </div>

      <!-- ── STEP 2: Payment ─────────────────────────────────────── -->
      <div class="col-lg-8" id="step2Panel" style="display:none;">
        <div class="iraf-card mb-4">
          <!-- Donor summary -->
          <div class="donor-summary mb-4 p-3 rounded-3" style="background:var(--iraf-bg)">
            <h6 class="fw-700 mb-2 text-muted text-uppercase" style="font-size:.75rem;letter-spacing:.07em">Donor Details</h6>
            <div id="donorSummary"></div>
          </div>

          <h3 class="fw-800 mb-1">Payment Details</h3>
          <p class="text-muted small mb-4">Select an amount and payment method.</p>

          <div id="paymentAlert" class="iraf-alert mb-3"></div>

          <form id="paymentForm" class="iraf-form" novalidate>
            <!-- Amount buttons -->
            <label class="form-label">Select Amount</label>
            <div class="amount-btns mb-3" id="amountBtns">
              <?php foreach ([500, 1000, 2000, 5000] as $amt): ?>
              <button type="button" class="amt-btn <?= $amt === 5000 ? 'selected' : '' ?>" data-amount="<?= $amt ?>">₹<?= number_format($amt) ?></button>
              <?php endforeach; ?>
            </div>
            <input type="number" class="form-control mb-4" id="customAmount" placeholder="Or enter custom amount" min="1" />

            <!-- Payment method -->
            <label class="form-label">Payment Method</label>
            <div class="payment-methods mb-3" id="paymentMethods">
              <?php
              $methods = [
                ['id'=>'UPI',      'icon'=>'📲', 'label'=>'UPI / Google Pay / PhonePe / Paytm'],
                ['id'=>'Razorpay', 'icon'=>'💳', 'label'=>'Razorpay Gateway'],
                ['id'=>'QR Code',  'icon'=>'📱', 'label'=>'QR Code Scan'],
              ];
              foreach ($methods as $m): ?>
              <div class="pay-method <?= $m['id'] === 'UPI' ? 'selected' : '' ?>" data-method="<?= $m['id'] ?>">
                <span><?= $m['icon'] ?></span> <?= $m['label'] ?>
              </div>
              <?php endforeach; ?>
            </div>

            <!-- UPI details -->
            <div id="upiDetails" class="my-3 p-3 rounded-3" style="background:#f8fafc; border:1.5px solid #e2e8f0">
              <label class="form-label fw-700 text-dark mb-2">Instant UPI Payment</label>
              <div class="d-flex gap-2 mb-3 flex-wrap">
                <span class="badge bg-white text-dark border p-2"><i class="fab fa-google-pay text-primary me-1"></i> Google Pay</span>
                <span class="badge bg-white text-dark border p-2"><i class="fas fa-mobile-alt me-1" style="color:#5f259f"></i> PhonePe</span>
                <span class="badge bg-white text-dark border p-2"><i class="fas fa-wallet text-info me-1"></i> Paytm</span>
                <span class="badge bg-white text-dark border p-2"><i class="fas fa-university text-success me-1"></i> BHIM UPI</span>
              </div>
              <input type="text" class="form-control" id="upiIdInput" placeholder="Enter UPI ID / VPA (e.g. name@okaxis, mobile@ybl, username@paytm)" value="donor@upi" />
              <small class="form-text text-muted mt-1 d-block">Enter any valid VPA / UPI ID to process instant payment.</small>
            </div>

            <!-- QR Code display -->
            <div id="qrDisplay" class="text-center my-3" style="display:none">
              <img src="<?= APP_URL ?>/assets/images/payment01.png" alt="QR Code" class="qr-img" />
              <p class="text-muted small mt-2">Scan with any UPI app (Google Pay, PhonePe, Paytm) to pay</p>
            </div>

            <div class="d-flex gap-3 mt-4">
              <button type="button" class="btn btn-outline-secondary rounded-pill px-4" id="backToStep1Btn">
                <i class="fas fa-arrow-left me-2"></i> Back
              </button>
              <button type="button" class="btn-iraf btn flex-fill" id="donateSubmitBtn">
                DONATE NOW <i class="fas fa-heart ms-2"></i>
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- ── STEP 3: Receipt ─────────────────────────────────────── -->
      <div class="col-lg-8" id="step3Panel" style="display:none;">
        <div class="iraf-card text-center">
          <div class="receipt-check">✓</div>
          <h3 class="fw-800 mt-3">Thank You!</h3>
          <p class="text-muted mb-4">Your donation has been received. Download your receipt below.</p>
          <div id="receiptBox" class="receipt-box text-start mb-4"></div>
          <div class="d-flex gap-3 justify-content-center">
            <button class="btn-iraf btn" id="downloadReceiptBtn">
              <i class="fas fa-download me-2"></i> Download PDF
            </button>
            <button class="btn btn-outline-secondary rounded-pill px-4" id="newDonationBtn">
              New Donation
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

<!-- ═══ RAZORPAY GATEWAY MODAL (WITH INSTANT UPI & CARDS) ════════════════════ -->
<div class="modal fade" id="razorpayTestModal" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
      <div class="modal-header border-0 text-white p-3" style="background:#009975">
        <div class="d-flex align-items-center gap-2">
          <span class="fs-4">💳</span>
          <div>
            <h6 class="modal-title fw-800 text-white mb-0">Razorpay Checkout Window</h6>
            <small class="text-white-50">Merchant: IRAF Foundation</small>
          </div>
        </div>
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
      </div>
      <div class="modal-body p-4 text-start">

        <!-- Merchant Summary -->
        <div class="p-3 rounded-3 mb-3" style="background:#f8fafc; border:1px solid #e2e8f0">
          <div class="d-flex justify-content-between text-muted small mb-1">
            <span>Order ID</span><strong id="rzpTestOrderId">order_THD1ki6SDfAqR5</strong>
          </div>
          <div class="d-flex justify-content-between text-muted small mb-1">
            <span>Total Payable</span><strong id="rzpTestAmount" class="text-success fs-6">₹ 5,000.00</strong>
          </div>
        </div>

        <!-- Payment Method Selectors -->
        <h6 class="fw-700 mb-2">Select Payment Method inside Razorpay</h6>
        <ul class="nav nav-pills nav-fill mb-3" id="rzpPaymentTabs" role="tablist">
          <li class="nav-item" role="presentation">
            <button class="nav-link active fw-700 py-2" id="rzpUpiTab" data-bs-toggle="pill" data-bs-target="#rzpUpiContent" type="button" role="tab">
              📲 UPI / GPay / PhonePe
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button class="nav-link fw-700 py-2" id="rzpCardTab" data-bs-toggle="pill" data-bs-target="#rzpCardContent" type="button" role="tab">
              💳 Card
            </button>
          </li>
        </ul>

        <div class="tab-content" id="rzpTabContent">
          <!-- UPI Tab -->
          <div class="tab-pane fade show active p-3 rounded-3 border bg-light" id="rzpUpiContent" role="tabpanel">
            <label class="form-label fw-700 small text-dark mb-1">Instant UPI Apps &amp; VPA</label>
            <div class="d-flex gap-2 mb-3 flex-wrap">
              <span class="badge bg-white text-dark border p-2"><i class="fab fa-google-pay text-primary me-1"></i> Google Pay</span>
              <span class="badge bg-white text-dark border p-2"><i class="fas fa-mobile-alt text-purple me-1" style="color:#5f259f"></i> PhonePe</span>
              <span class="badge bg-white text-dark border p-2"><i class="fas fa-wallet text-info me-1"></i> Paytm</span>
              <span class="badge bg-white text-dark border p-2"><i class="fas fa-university text-success me-1"></i> BHIM</span>
            </div>
            <input type="text" class="form-control mb-2" value="success@razorpay" placeholder="Enter UPI ID (e.g. success@razorpay)" />
            <small class="text-muted d-block mb-3">Razorpay Test VPA: <code>success@razorpay</code></small>
            <button type="button" class="btn btn-success w-100 fw-700 py-2 rounded-pill" id="rzpSimulateUpiSuccess">
              <i class="fas fa-check-circle me-1"></i> Pay via UPI / Google Pay
            </button>
          </div>

          <!-- Card Tab -->
          <div class="tab-pane fade p-3 rounded-3 border bg-light" id="rzpCardContent" role="tabpanel">
            <label class="form-label fw-700 small text-dark mb-1">Test Credit / Debit Card</label>
            <div class="row g-2 mb-3">
              <div class="col-12"><input type="text" class="form-control" value="4111 1111 1111 1111" readonly /></div>
              <div class="col-6"><input type="text" class="form-control" value="12/30" readonly /></div>
              <div class="col-6"><input type="password" class="form-control" value="123" readonly /></div>
            </div>
            <button type="button" class="btn btn-primary w-100 fw-700 py-2 rounded-pill" id="rzpSimulateCardSuccess">
              <i class="fas fa-credit-card me-1"></i> Pay via Test Card
            </button>
          </div>
        </div>

        <button type="button" class="btn btn-link text-muted w-100 mt-2 text-decoration-none small" data-bs-dismiss="modal">
          Cancel Transaction
        </button>

      </div>
    </div>
  </div>
</div>
