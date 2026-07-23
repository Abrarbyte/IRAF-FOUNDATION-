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
              <button type="button" class="amt-btn" data-amount="<?= $amt ?>">₹<?= number_format($amt) ?></button>
              <?php endforeach; ?>
            </div>
            <input type="number" class="form-control mb-4" id="customAmount" placeholder="Or enter custom amount" min="1" />

            <!-- Payment method -->
            <label class="form-label">Payment Method</label>
            <div class="payment-methods mb-3" id="paymentMethods">
              <?php
              $methods = [
                ['id'=>'QR Code',     'icon'=>'📱', 'label'=>'QR Code'],
                ['id'=>'Razorpay',    'icon'=>'💳', 'label'=>'Razorpay'],
                ['id'=>'PayPal',      'icon'=>'🌐', 'label'=>'PayPal'],
                ['id'=>'Credit Card', 'icon'=>'💳', 'label'=>'Credit Card'],
                ['id'=>'UPI',         'icon'=>'📲', 'label'=>'UPI'],
                ['id'=>'Net Banking', 'icon'=>'🏦', 'label'=>'Net Banking'],
              ];
              foreach ($methods as $m): ?>
              <div class="pay-method" data-method="<?= $m['id'] ?>">
                <span><?= $m['icon'] ?></span> <?= $m['label'] ?>
              </div>
              <?php endforeach; ?>
            </div>

            <!-- QR Code display -->
            <div id="qrDisplay" class="text-center my-3">
              <img src="<?= APP_URL ?>/assets/images/payment01.png" alt="QR Code" class="qr-img" />
              <p class="text-muted small mt-2">Scan with any UPI app to pay</p>
            </div>

            <!-- Card details -->
            <div id="cardDetails" style="display:none">
              <div class="row g-3">
                <div class="col-12"><input type="text" class="form-control" placeholder="Card Number" maxlength="16" /></div>
                <div class="col-6"><input type="text" class="form-control" placeholder="MM/YY" maxlength="5" /></div>
                <div class="col-6"><input type="password" class="form-control" placeholder="CVV" maxlength="4" /></div>
              </div>
            </div>

            <!-- UPI details -->
            <div id="upiDetails" style="display:none">
              <input type="text" class="form-control" placeholder="Enter UPI ID (e.g. name@upi)" />
            </div>

            <!-- Net Banking -->
            <div id="netBankingDetails" style="display:none">
              <div class="row g-3">
                <div class="col-6"><input type="text" class="form-control" placeholder="Bank Name" /></div>
                <div class="col-6"><input type="text" class="form-control" placeholder="Account Number" /></div>
              </div>
            </div>

            <!-- Project -->
            <label class="form-label mt-3">Select Project <span class="text-danger">*</span></label>
            <select class="form-select mb-4" id="dProject" required>
              <option value="">Choose a project</option>
              <option>Medical Aid and Relief</option>
              <option>Vaccination and Prevention</option>
              <option>Maternal and Child Health</option>
              <option>Mental Health Support</option>
              <option>General Fund</option>
              <option>Emergency Relief</option>
              <option>Education Support</option>
              <option>Clean Water Access</option>
            </select>

            <div class="d-flex gap-3">
              <button type="button" class="btn btn-outline-secondary rounded-pill px-4" id="backToStep1Btn">
                <i class="fas fa-arrow-left me-2"></i> Back
              </button>
              <button type="button" class="btn-iraf btn flex-fill" id="donateSubmitBtn">
                DONATE <i class="fas fa-heart ms-2"></i>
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
